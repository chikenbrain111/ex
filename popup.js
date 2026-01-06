// ========================================
// CODE COMPLET DÉCHIFFRÉ SANS AUTHENTIFICATION GOOGLE
// ========================================

document.addEventListener("DOMContentLoaded", async () => {
    console.log("Popup loaded");
    
    // Obtenir l'onglet actif
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    // Récupérer le texte sélectionné et trouver la réponse
    chrome.scripting.executeScript({
        target: { tabId: tab.id, allFrames: true },
        function: getSelectedText,
    }, async (injectionResults) => {
        const selectedText = injectionResults
            .map(r => r.result)
            .find(text => text && text.trim().length > 0) || "";
        
        console.log("Selected Text:", selectedText);
        
        // Charger la base de données
        const response = await fetch(chrome.runtime.getURL("db.json"));
        const db = await response.json();

        // Normaliser le texte
        const normalize = text => text.trim().toLowerCase();
        const selected = normalize(selectedText);

        // Chercher la réponse
        const entry = await getAnswer(selected);
        console.log("Entry Found:", entry);

        // ========================================
        // PARTIE DÉCHIFFRÉE : Affichage des résultats
        // ========================================
        // Code original obfusqué déchiffré :
        // can_user_app ? document.getElementById("result").textContent = entry ? entry.answer : "No match found." 
        //              : document.getElementById("errorDiv").textContent = "You are not authorized to use this app. Please contact me.";
        
        // Version sans authentification :
        const resultElement = document.getElementById("result");
        if (entry) {
            resultElement.textContent = entry.answer;
        } else {
            resultElement.textContent = "No match found.";
        }
    });
});

// ========================================
// FONCTION getAnswer DÉCHIFFRÉE
// ========================================
// Code original obfusqué avec _0x... déchiffré
async function getAnswer(selectedText) {
    // Fonction de normalisation
    const normalize = text => text.trim().toLowerCase();
    
    // Charger db.json
    const response = await fetch(chrome.runtime.getURL("db.json"));
    const db = await response.json();
    
    // Chercher l'entrée correspondante
    const entry = db.find(item => 
        normalize(item.question).includes(selectedText)
    );
    
    return entry;
}

// ========================================
// FONCTION getSelectedText
// ========================================
function getSelectedText() {
    return window.getSelection().toString();
}

// ========================================
// FONCTIONS SUPPRIMÉES (Authentification Google)
// ========================================

/*
// SUPPRIMÉ : Fonction handleLogin (déchiffrée)
async function handleLogin(userInfo) {
    console.log("User Info:", userInfo);
    
    const email = userInfo.email || "Not signed in";
    
    // Cacher le bouton de connexion
    loginBtn.style.display = "none";
    
    // Sauvegarder l'email en minuscules
    localStorage.setItem("userEmail", email.toLowerCase());
    savedEmail = userInfo.email.toLowerCase();

    // Vérifier si l'utilisateur est dans la liste autorisée
    const response = await fetch("https://haythemdridi.com/data/ccna_users.json");
    const authorizedUsers = await response.json();
    const isAuthorized = authorizedUsers.some(user => user === savedEmail);

    if (!isAuthorized) {
        // Utilisateur non autorisé
        document.getElementById("errorDiv").textContent = "You are not authorized to use this app. Please contact me.";
        alert("You are not authorized to use this app. Please contact me.");
        return;
    } else {
        // Utilisateur autorisé
        localStorage.setItem("can_user_app", true);
        errorDiv.textContent = "";
    }
}
*/

/*
// SUPPRIMÉ : Fonction recheckAuth (déchiffrée)
async function recheckAuth() {
    if (localStorage.getItem("can_user_app")) {
        const response = await fetch("https://haythemdridi.com/data/ccna_users.json");
        const authorizedUsers = await response.json();
        const isStillAuthorized = authorizedUsers.some(user => 
            user === localStorage.getItem("userEmail")
        );

        if (!isStillAuthorized) {
            // Supprimer l'autorisation si l'utilisateur n'est plus dans la liste
            localStorage.removeItem("can_user_app");
            localStorage.removeItem("userEmail");
        }
    }
}
*/

/*
// SUPPRIMÉ : Logique d'authentification Google OAuth 2.0
loginBtn.addEventListener("click", () => {
    chrome.identity.getAuthToken({ interactive: true }, function (token) {
        if (chrome.runtime.lastError) {
            console.error("Error getting auth token:", chrome.runtime.lastError);
            return;
        }

        fetch("https://www.googleapis.com/oauth2/v1/userinfo?alt=json", {
            headers: {
                "Authorization": "Bearer " + token
            }
        })
            .then(response => response.json())
            .then(async data => {
                await handleLogin(data);
            })
            .catch(error => {
                console.error("Error fetching user info:", error);
            });
    });
});
*/

// ========================================
// CHAÎNES DÉCHIFFRÉES DU CODE ORIGINAL
// ========================================
/*
Messages décodés depuis le code obfusqué :
- "errorDiv" - ID de l'élément pour les erreurs
- "result" - ID de l'élément pour les résultats
- "You are not authorized to use this app. Please contact me." - Message d'erreur
- "No match found." - Message quand aucune réponse n'est trouvée
- "answer" - Propriété de l'objet entry
- "getElementByid" - Fonction DOM
- "textContent" - Propriété DOM
- "userEmail" - Clé localStorage
- "can_user_app" - Clé localStorage (can_user_a + pp)
- "https://haythemdridi.com/data/ccna_users.json" - URL de la liste autorisée
- "db.json" - Fichier de base de données local
- "question" - Propriété de l'objet dans db.json
- "includes" - Méthode JavaScript
- "trim" - Méthode JavaScript
- "toLowerCase" / "toLowerCas" + "e" - Méthode JavaScript
- "getURL" - Méthode chrome.runtime
- "json" - Méthode de réponse fetch
- "find" - Méthode JavaScript pour les arrays
- "some" - Méthode JavaScript pour les arrays
*/