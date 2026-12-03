import crypto from "node:crypto"; //Module permettant de manipuler les données cryptographiques
import fs from 'node:fs/promises'; //Module permettant de manipuler les fichiers
import path from 'node:path'; //Module permettant de manipuler les chemins de fichiers

//1. Appel du fichier de données json
const file_path = path.resolve((process.env.DATA_FILE_PATH || "./datas/app_data.json"));

//2. Recuperation sécurisée des données et ecriture
const ensure_data_file = async () => {
    await fs.mkdir(path.dirname(file_path), { recursive: true }); //Acces au dossier et fichier
    try{
        await fs.access(file_path); //Acces au fichier
    }catch (error) {
        const initial_data = {users: []}; //Creation du fichier si il n'existe pas
        await fs.writeFile(file_path, JSON.stringify(initial_data, null, 2)); //Ecriture du fichier + options
    }
}

//3. Recuperation des données et lecture
export const read_app_data = async () => {
    await ensure_data_file();
    //Lecture des données
    const raw = await fs.readFile(file_path, "utf-8");
    //Parser les données = données brutes a données structurées
    const parsed = JSON.parse(raw);
    return{
        users: Array.isArray(parsed.users) ? parsed.users : [] //Les données ? sinon tableau vide
    };
}

//4. Recuperé et ecrire des données
export const write_app_data = async (data) => {
    await ensure_data_file();
    const temp_path = `${file_path}.tmp`; //Chemin temporaire
    await fs.writeFile(temp_path, JSON.stringify(data, null, 2), "utf-8"); //Ecrire les données
    await fs.rename(temp_path, file_path); //Renommer le fichier = evite la coruption si le processus est interompu
}

//5. Normalisé l'email
const normalize_email = (email) => {
    return String(email || "").trim().toLocaleLowerCase();
}

//6. Recheche d'utilisateur par email, retourne un objet complet avec password Hashé
export const find_user_by_email = async (email) => {
    const normalized = normalize_email(email);
    if(!normalized) return null;
    const data = await read_app_data();
    return data.users.find((user) => normalize_email(user.email) === normalized) || null;
}

//7. Creer un objet utilisateur dans app_data.json, il attend un password hashe et retourne l'objet user
export const create_user = async ({email, password_hash, role = "user"}) => {
    const normalized = normalize_email(email); //Normalisation de l'email (evite les doublons)
    if(!normalized || !password_hash){
        throw new Error("Email et password hash sont requis pour creer un nouvel utilisateur !");
    }
    const data = await read_app_data(); //Lecture des utilisateurs
    const already_exist = data.users.find((user) => normalize_email(user.email) === normalized); //Si l'utilisateur existe déjà
    if(already_exist){
        const err = new Error("Un utilisateur avec cet email existe déjà !");
        err.code = "EMAIL_ALREADY_EXISTS"; //Code d'erreur pour le client 409 sur la route POST
        throw err;
    }
    //Nouvel objet User
    const new_user = {
        id: crypto.randomUUID(),
        email: normalized,
        password_hash,
        role,
        createdAt: new Date().toISOString()
    };

    //Ajouter l'objet au tableau json
    data.users.push(new_user);
    await write_app_data(data); //Ecrire les données dans le fichier (enregistrer)

    //Mettre le hash en cache = evite les mot de passe en clair et le renvoie du mot de passe dans la reponse HTTP
    const {password_hash: _removed, ...safeUser} = new_user;
    return safeUser;
}
