import "dotenv/config"; // Chargement des variables d'environnement depuis le fichier .env
import express from "express";// Microframework pour creer des serveurs et routes
import router from "./routes/router.js"; //Fichier contenant les routes de l'application
import path from "path"; // Module pour travailler avec les chemins de fichiers
import {fileURLToPath} from "node:url"; // Module pour convertir une URL en chemin de fichier

//Gestion de conversion URL en chemin de fichier
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const frontend_path = path.resolve(__dirname, "../../frontend");

const app = express(); //Instance d'express
const port = Number(process.env.PORT) || 3000; // Port d'écoute du serveur backend
//USES
app.use(express.static(frontend_path));// Chemin vers le dossier frontend (les fichier statique accessible)
app.use(express.json());// Middleware pour parser les requêtes JSON
app.use(router); // Middleware pour utiliser les routes définies dans le fichier router.js prefixé par auth

//Ecoute
app.listen(port, () => {
    console.log(`Serveur backend démarré sur le port http://localhost:${port}`);
});