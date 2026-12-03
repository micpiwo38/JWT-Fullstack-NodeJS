import express from "express"; //Microframework pour créer des serveurs et des routes
import bcrypt from "bcryptjs"; //Librairie pour hasher les mots de passe
import jwt from "jsonwebtoken"; //Librairie pour créer des tokens JWT
import {find_user_by_email, create_user} from "../store.js"; //Fonction pour trouver un utilisateur par email et créer un nouvel utilisateur
import {authenticate_token} from "../middleware/auth.js"; //Fonction pour authentifier un token JWT
import {read_app_data} from "../store.js"; //Fonction pour lire les données de l'application

//1. Le router pour les routes de l'authentification
const router = express.Router();
const BCRYPT_ROUNDS = 10; //Nombre de tours de hachage pour bcrypt

//2. Recuperer le JWT
const get_jwt_secret = () => {
    const secret = process.env.JWT_SECRET;
    if(!secret){
        throw new Error("JWT_SECRET est requis, il est manquant dans le variables d'environnement (.env) !");
    }
    return secret;
}

//3. Verifier l'email avec des Regex
const is_valid_email = (email) => {
    return typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

//4. Inscription utilisateur = POST /auth/register
router.post("/register", async (req, res) => {
    try {
        const {email, password} = req.body; //Récupérer les données de l'utilisateur depuis la requête ou objet vide
        //Verifié email avec REGEX
        if(!is_valid_email(email)){
            return res.status(400).json({error: "L'email n'est pas valide"});
        }
        //Mot de passe = string + longuer
        if(typeof password !== "string" || password.length < 8){
            return res.status(400).json({error: "Le mot de passe doit être une chaîne de caractères de longueur minimum de 8 caractères"});
        }
        //Hashé le mot de passe avec bcrypt
        const password_hash = await bcrypt.hash(password, BCRYPT_ROUNDS);
        //Creer objet user
        const created_user = await create_user({
            email, password_hash, role: "user"
        });
        console.log("Utilisateur créé avec succès", created_user);
        //Status si ca marche
        return res.status(201).json({
            message: "Utilisateur créé avec succès",
            user: created_user
        });
    }catch (error){
        if(error.code === "EMAIL_ALREADY_EXISTS"){
            return res.status(409).json({error: "L'email existe déjà"});
        }
        console.error("Erreur POST /register" + error);
        return res.status(500).json({error: "Une erreur est survenue lors de la création de l'utilisateur coté serveur ! " + error});
    }
});

//5. Connexion utilisateur = POST /auth/login
router.post("/login", async (req, res) => {
    try
    {
        const {email, password} = req.body ?? {};
        if(!is_valid_email(email) || typeof password !== "string" || password.length === 0){
            return res.status(400).json({error: "Email et mot de passe sont obligatoires !"});
        }
        //Recherche objet user
        const user = await find_user_by_email(email);
        const generic_auth_error = "Vos identifiants sont incorrects";
        if(!user || !user.password_hash){
            return res.status(401).json({error: generic_auth_error});
        }
        //Verification du mot de passe hashé
        const is_valid_password = await bcrypt.compare(password, user.password_hash);
        if(!is_valid_password){
            return res.status(401).json({error: generic_auth_error});
        }
        //Création du token payload jwt
        const payload = {
            sub: user.id,
            email: user.email,
            role: user.role || "user",
        };
        //Le jeton temporaire
        const token = jwt.sign(payload, get_jwt_secret(),{
            expiresIn: process.env.JWT_EXPIRES_IN || "1h",
        });

        return res.status(200).json({
            token,
            tokenType: "Bearer",
            expiresIn: process.env.JWT_EXPIRES_IN || "1h",
            user:{
                id: user.id,
                email: user.email,
                role: user.role || "user",
            }
        });
    }catch (error){
        console.error("Erreur POST /auth/login" + error);
        return res.status(500).json({error: "Une erreur est survenue lors de la connexion de l'utilisateur coté serveur !"});
    }
});

//6. Acces au profile une fois l'utilisateur connecté
router.get("/profile", authenticate_token, async (req, res) => {
    try{
        const data = await read_app_data();
        const user = data.users.find(u => u.id === req.user.id);
        if(!user){
            return res.status(404).json({message: "Utilisateur non trouvé"});
        }
        return res.status(200).json({
            user: {
                id: user.id,
                email: user.email,
                role: user.role || "user",
                createdAt: user.createdAt,
            },
            tokenMeta:{
                issueAt: req.user.iat,
                expireAt: req.user.exp,
            }
        });
    }catch (error){
        console.error("Erreur GET /profile" + error);
        return res.status(500).json({message: "Erreur interne du serveur lors de la récupération du profile de l'utilisateur"});
    }
})

export default router;