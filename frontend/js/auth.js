/*
    Ce fichier gère le JWT dans localStorage, vérifie l'état de connexion via :
    /profile (ou la route protégée de ton router.js), et affiche Login (et Register) si déconnecté, ou Logout si connecté :
*/

const TOKEN_KEY = "jwt_token"; // Clé pour stocker le JWT dans localStorage
export const get_token = () => {
    return localStorage.getItem(TOKEN_KEY); // Récupère le JWT stocké dans localStorage
}

//1. Mutter le token
export const set_token = (token) => {
    localStorage.setItem(TOKEN_KEY, token);
}

//1. BIS
export const clear_token = () => {
    localStorage.removeItem(TOKEN_KEY);
}

//2. Fonction de deconnexion
export const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    //Redirige vers la page d'accueil
    window.location.href = "/login.html";
}
//3. Recuperer l'utilisateur connecté
export const get_current_user = async () =>{
    const token = get_token();
    if(!token) return null;
    try {
        const res = await fetch("/profile",{
            headers: {
                Authorization: `Bearer ${token}`
            },
        });
        if(!res.ok){
            localStorage.removeItem(TOKEN_KEY);
            return null;
        }
        const data = await res.json();
        return data.user ?? data;
    }catch (error){
        return null;
    }
}

//4. Initialisé la navbar
export const init_navbar = async () => {
    const container = document.getElementById("nav-auth");
    const welcome_element = document.getElementById("welcome-message");

    if(!container) return;
    const user = await get_current_user(); //Recuperer utilisateur connecté

    if(user){
        container.innerHTML = `
            <span>${escapeHtml(user.email)}</span>
            <button type="button" class="btn btn-success mx-3" id="logout-btn">Deconnexion</button>
        `;
        //Le bouton de deconnexion
        document.getElementById("logout-btn")?.addEventListener("click", logout);
        //Si on est connecté
        if(welcome_element){
            welcome_element.textContent = `Bienvenue :  ${user.email}`;
        }
    }else{
        container.innerHTML = `
          <a class="btn btn-success mx-3" href="/login.html">Connexion</a>
          <a class="btn btn-info" href="/register.html">Inscription</a>
        `;
        if(welcome_element){
            welcome_element.textContent = `Vous n'êtes pas connecté`;
        }
    }
}
//5. Helper function to escape HTML characters
const escapeHtml = (value) =>{
    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;");
}