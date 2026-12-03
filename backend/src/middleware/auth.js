import jwt from "jsonwebtoken"; // Middleware pour vérifier les tokens JWT

//1. Recupere la clé secrète depuis le fichier .env
const get_jwt_secret = () => {
    const secret = process.env.JWT_SECRET;
    if(!secret) {
        throw new Error("JWT_SECRET est manquant dans le fichier .env");
    }
    return secret;
}
//2. Middleware express verifie l'entete de la requète => "Authorization: Bearer <token>"
//Il attache le paylaod decodé de req.user si le jeton (token) est valide
export const authenticate_token = (req, res, next) => {
    try{
        const auth_header = req.headers.authorization; // Recupere l'entete de la requete
        if(!auth_header || typeof auth_header !== "string") {
            return res.status(401).json({message: "Jeton (token) d'authentification est manquant"});
        }
        const parts = auth_header.trim().split(/\s+/); // Split l'entete de la requete en deux parties
        if(parts.length !== 2 || parts[0].toLocaleLowerCase() !== "bearer" || !parts[1]) {
            return res.status(401).json({message: "Format du jeton (token) d'authentification est invalide : attendu Bearer <token>"});
        }
        //Le jeton (token) est la partie[1]
        const token = parts[1];
        //Decodé le token
        const decoded = jwt.verify(token, get_jwt_secret());
        //Requète de recherche de l'utilisateur
        req.user = {
            id: decoded.sub,
            email: decoded.email,
            role: decoded.role || "user",
            iat: decoded.iat,
            exp: decoded.exp,
        };
        return next();
    }catch (error){
        if(error.name === "JsonWebTokenError") {
            return res.status(401).json({message: "Le jeton (token) est invalide !"});
        }
        if(error.name === "TokenExpiredError") {
            return res.status(401).json({message: "Le jeton (token) à expiré, merci de vous reconnecté !"});
        }
        console.error("Erreur middleware authenticateToken : " + error);
        return res.status(500).json({message: "Erreur interne du serveur lors de la vérification du jeton (token) d'authentification"});
    }
}

