function goBack() {
    window.history.back();
}

// Map des sections à leurs noms affichés
const sectionNames = {
    section1: "Tâches quotidiennes et consommation",
    section2: "Gestion de l'eau et protection de la nature",
    section3: "Triage de déchets"
};

// Fonction pour afficher étoiles selon score (0-5)
function renderStars(score) {
    const maxStars = 5;
    let starsHtml = '';
    for(let i = 1; i <= maxStars; i++) {
        if(i <= score) {
            starsHtml += '<span class="star filled">★</span>';
        } else {
            starsHtml += '<span class="star empty">☆</span>';
        }
    }
    return starsHtml;
}

// Fonction pour afficher les scores dans la page
function displayScores(scores) {
    const container = document.getElementById('scores-container');
    container.innerHTML = ''; // reset
    
    for (const sectionKey in scores) {
        if (scores.hasOwnProperty(sectionKey)) {
            const score = scores[sectionKey];
            const title = sectionNames[sectionKey] || sectionKey;
            
            const item = document.createElement('div');
            item.className = 'score-item';
            
            item.innerHTML = `
                <div class="score-title">${title}</div>
                <div class="stars">${renderStars(score)}</div>
            `;
            container.appendChild(item);
        }
    }
}

// Fetch scores depuis l'API
async function fetchScores() {
    try {
        const response = await fetch('/api/best_scores');
        if (!response.ok) throw new Error('Erreur réseau');
        const scores = await response.json();
        
        // Les scores de la DB sont numériques, souvent entre 0 et 5
        // Si tes scores sont sur une autre échelle, adapte ici
        
        // Par sécurité, clamp les scores entre 0 et 5 entiers
        for (const key in scores) {
            if (scores.hasOwnProperty(key)) {
                let val = parseInt(scores[key], 10);
                if (isNaN(val) || val < 0) val = 0;
                else if (val > 5) val = 5;
                scores[key] = val;
            }
        }
        
        displayScores(scores);
    } catch (err) {
        console.error('Erreur lors de la récupération des scores:', err);
    }
}

// Initialisation au chargement
window.addEventListener('DOMContentLoaded', fetchScores);
