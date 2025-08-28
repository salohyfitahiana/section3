// Fonction pour passer de la page d'accueil au quiz
function startQuizPage() {
    document.getElementById("home-page").style.display = "none";
    document.getElementById("quiz-page").style.display = "block";
    startQuiz();
}

// Fonction pour revenir à la page d'accueil
function goBackToHome() {
    document.getElementById("quiz-page").style.display = "none";
    document.getElementById("home-page").style.display = "flex";
}

// Tableau de questions original
const originalQuestions = [
    { q: "Que signifie 'trier les déchets' ?", answers: ["Les mélanger", "Les séparer selon leur type", "Les enterrer"], correct: 1 },
    { q: "Pourquoi trier les déchets ?", answers: ["Pour polluer plus", "Pour recycler et protéger la nature", "Pour décorer la maison"], correct: 1 },
    { q: "Quel objet peut-on réutiliser ?", answers: ["Sac en tissu", "Canette jetée", "Papier sale"], correct: 0 },
    { q: "Quelle est la couleur habituelle des poubelles de recyclage plastique ?", answers: ["Jaune", "Rouge", "Bleu"], correct: 0 },
    { q: "Que faire avec du papier encore propre ?", answers: ["Le jeter", "Le réutiliser", "Le brûler"], correct: 1 },
    { q: "Pourquoi les déchets plastiques sont dangereux ?", answers: ["Ils se décomposent très vite", "Ils polluent longtemps et blessent les animaux", "Ils nourrissent les plantes"], correct: 1 },
    { q: "Que faire des vieux vêtements abîmés ?", answers: ["Les jeter n’importe où", "Les recycler ou les transformer", "Les laisser dehors"], correct: 1 },
    { q: "Quel est l’avantage du compostage ?", answers: ["Nourrir le sol naturellement", "Créer des déchets en plus", "Produire du plastique"], correct: 0 },
    { q: "Vrai ou Faux : Recycler aide à économiser les ressources naturelles.", answers: ["Vrai", "Faux"], correct: 0 },
    { q: "Dans quelle poubelle mettre du verre cassé ?", answers: ["Recyclage verre", "Compost", "Plastique"], correct: 0 },
    { q: "Que mettre dans un compost ?", answers: ["Restes de légumes, feuilles", "Plastique", "Verre cassé"], correct: 0 },
    { q: "Dans quelle poubelle mettre les bouteilles en plastique ?", answers: ["Poubelle recyclage", "Poubelle compost", "Poubelle ordinaire"], correct: 0 },
    { q: "Quel type de déchet peut être recyclé ?", answers: ["Plastique, papier, métal", "Terre, sable", "Eau sale"], correct: 0 },
    { q: "Vrai ou Faux : On peut mettre des piles usées dans la nature.", answers: ["Vrai", "Faux"], correct: 1 },
    { q: "Le compostage permet de recycler quels déchets ?", answers: ["Déchets alimentaires et déchets de jardin", "Plastique et métal", "Verre et piles"], correct: 0 },
    { q: "Le verre peut être recyclé indéfiniment ?", answers: ["Vrai", "Faux"], correct: 0 },
    { q: "Quel geste évite le gaspillage alimentaire ?", answers: ["Planifier les repas et conserver correctement les aliments", "Jeter les restes", "Acheter plus que nécessaire"], correct: 0 },
    { q: "Quelle action réduit le poids des déchets plastiques à la source ?", answers: ["Utiliser des produits avec sacs réutilisables et éviter les emballages superflus", "Acheter beaucoup de plastique", "Brûler les déchets"], correct: 0 },
    { q: "Quel matériau est le plus facile à recycler ?", answers: ["Le verre", "Le plastique", "Le papier sale"], correct: 0 }
];

let questions = [];
let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let isGameMode = true;

// Fonction pour mélanger un tableau (Fisher-Yates shuffle)
function shuffleQuestions(array) {
    let arr = array.slice();
    for (let i = arr.length -1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// Fonction pour prendre 5 questions aléatoires parmi toutes
function pickFiveRandomQuestions() {
    const shuffled = shuffleQuestions(originalQuestions);
    return shuffled.slice(0, 5);
}

// Fonction pour lancer les confettis "plof"
function launchConfetti() {
    const container = document.getElementById('confetti-container');
    container.innerHTML = '';
    const colors = ['#f00', '#0f0', '#00f', '#ff0', '#f0f', '#0ff'];
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = Math.random() * 100 + 'vh';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animation = `confetti-fall ${3 + Math.random() * 3}s linear forwards`;
        container.appendChild(confetti);
    }
}

// Animation CSS pour les confettis
const style = document.createElement('style');
style.textContent = `
    @keyframes confetti-fall {
        0% { transform: translateY(-10vh) translateX(0); opacity: 1; }
        100% { transform: translateY(110vh) translateX(100px); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Démarrer le quiz
function startQuiz() {
    questions = pickFiveRandomQuestions();  // 5 questions aléatoires
    currentQuestion = 0;
    score = 0;
    selectedAnswer = null;
    isGameMode = true;
    document.getElementById("result-content").classList.remove("active");
    document.querySelector(".question-container").style.display = "block";
    loadQuestion();
}

// Fonction retour (bouton retour)
function goBack() {
    if (!isGameMode) {
        // Si on est sur l'écran résultat, recommencer le quiz
        startQuiz();
        return;
    }
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    } else {
        // Premier question, revenir à l'accueil
        goBackToHome();
    }
}

// Charger une question
function loadQuestion() {
    isGameMode = true;
    document.getElementById("result-content").classList.remove("active");
    document.querySelector(".question-container").style.display = "block";
    document.getElementById("answers").style.display = "flex";
    document.getElementById("validate-btn").style.display = "none";

    const q = questions[currentQuestion];
    document.getElementById("question-number").textContent = currentQuestion + 1;
    document.getElementById("question").textContent = q.q;

    const answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = "";
    ["A", "B", "C"].forEach((letter, index) => {
        if (q.answers[index]) {
            const btn = document.createElement("button");
            btn.className = "answer-btn";
            btn.innerHTML = `<div class="answer-letter">${letter}</div><div>${q.answers[index]}</div>`;
            btn.onclick = () => selectAnswer(btn, index);
            answersDiv.appendChild(btn);
        }
    });
    selectedAnswer = null;
}

// Sélectionner une réponse
function selectAnswer(button, index) {
    document.querySelectorAll('.answer-btn').forEach(btn => btn.classList.remove('selected'));
    button.classList.add('selected');
    selectedAnswer = index;
    document.getElementById("validate-btn").style.display = "block";
}

// Valider la réponse
function validateAnswer() {
    if (selectedAnswer === null) {
        alert('Veuillez sélectionner une réponse');
        return;
    }
    if (selectedAnswer === questions[currentQuestion].correct) {
        score++;
    }
    currentQuestion++;
    if (currentQuestion < questions.length) {
        setTimeout(loadQuestion, 500);
    } else {
        setTimeout(endQuiz, 500);
    }
}

// Fin du quiz
function endQuiz() {
    isGameMode = false;
    document.querySelector(".question-container").style.display = "none";
    document.getElementById("result-content").classList.add("active");

    const resultMessage = document.getElementById("result-message");
    const scoreDisplay = document.getElementById("score-display");
    const responsibilityMessage = document.getElementById("responsibility-message");

    scoreDisplay.textContent = `Ton score : ${score}/5`;
    if (score >= 3) {
        launchConfetti();
        resultMessage.innerHTML = `<div class="wow-text">Félicitations ! 🎉 Vous avez réussi !</div>`;
        responsibilityMessage.textContent = "Vous êtes responsable";
        document.getElementById("nextlevel-btn").style.display = "block";
        document.getElementById("restart-btn").style.display = "none";
    } else {
        resultMessage.innerHTML = `<div class="oh-non-text">Dommage... 😢 Essayez encore !</div>`;
        responsibilityMessage.textContent = "Vous êtes irresponsable";
        document.getElementById("restart-btn").style.display = "block";
        document.getElementById("nextlevel-btn").style.display = "none";
    }
}

// Recommencer le quiz
function restartQuiz() {
    document.getElementById("result-content").classList.remove("active");
    startQuiz();
}
// Niveau suivant
function nextLevel() {
    document.getElementById("quiz-page").style.display = "none";
    document.getElementById("level2-page").style.display = "block";
    startLevel2(); // 🔥 démarre automatiquement sans cliquer
}


// Niveau suivant
function nextLevel() {
    alert("🎉 Bravo ! Tu passes au niveau suivant 🎉!");
}

// Liaison bouton retour à la fonction goBack
document.getElementById("backScreen3").addEventListener("click", goBack);

let mascotte, gameArea;
let scoreLevel2 = 0;
let timer = 30; 
let timerInterval;
let wasteInterval; 
let currentWaste = null;
let heldWaste = null; // 🔥 ce que la mascotte tient

// --- Lancer le niveau 2 ---
function nextLevel() {
    document.getElementById("quiz-page").style.display = "none";
    document.getElementById("level2-page").style.display = "block";
    startLevel2(); 
}
// Lancer le jeu après clic sur le bouton
document.getElementById("startLevel2Btn").addEventListener("click", () => {
    document.getElementById("instructions").style.display = "none"; // cacher instructions
    document.getElementById("hud").style.display = "flex"; // montrer score/timer
    document.getElementById("game-area").style.display = "block"; // montrer zone de jeu
    startLevel2();
});

// --- Démarrer le jeu ---
function startLevel2() {
    mascotte = document.getElementById("mascotte");
    gameArea = document.getElementById("game-area");

    // reset score + timer
    scoreLevel2 = 0;
    timer = 60;
    document.getElementById("score").textContent = "Score : " + scoreLevel2;
    document.getElementById("timer").textContent = "Temps : " + timer + "s";

    // reset
    if (currentWaste) { currentWaste.remove(); currentWaste = null; }
    heldWaste = null;

    // démarrer timer
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(updateTimer, 1000);

    // lancer un déchet toutes les 3s
    if (wasteInterval) clearInterval(wasteInterval);
    spawnWaste();
    wasteInterval = setInterval(spawnWaste, 3000);
}

// --- Timer ---
function updateTimer() {
    timer--;
    document.getElementById("timer").textContent = "Temps : " + timer + "s";
    if (timer <= 0) {
        clearInterval(timerInterval);
        clearInterval(wasteInterval);
        endLevel2();
    }
}

// --- Fin du niveau ---
function endLevel2() {
    if (currentWaste) currentWaste.remove();
    alert("⏰ Temps écoulé ! Ton score final est " + scoreLevel2);
    document.getElementById("level2-page").style.display = "none";
    document.getElementById("home-page").style.display = "flex";
}

// --- Apparition d’un déchet ---
function spawnWaste() {
    // ne pas spawn si la mascotte tient déjà quelque chose
    if (heldWaste) return;
    if (currentWaste) currentWaste.remove();

    const wastes = [
        { src: "banane.png", type: "compost" },
        { src: "orange.png", type: "compost" },
        { src: "papier.png", type: "papier" },
        { src: "carton.png", type: "papier" },
        { src: "sachet.png", type: "plastique" },
        { src: "bouteille.png", type: "plastique" }
    ];

    const wasteData = wastes[Math.floor(Math.random() * wastes.length)];
    const waste = document.createElement("img");
    waste.src = `/static/images/${wasteData.src}`;
    waste.className = "waste";
    waste.dataset.type = wasteData.type;
    waste.style.left = Math.floor(Math.random() * 600) + "px";
    waste.style.top = "100px";

    gameArea.appendChild(waste);
    currentWaste = waste;
}

// --- Déplacement mascotte ---
document.addEventListener("keydown", (e) => {
    if (!mascotte) return;

    let left = mascotte.offsetLeft;
    let top = mascotte.offsetTop;

    if (e.key === "ArrowLeft") mascotte.style.left = (left - 20) + "px";
    if (e.key === "ArrowRight") mascotte.style.left = (left + 20) + "px";
    if (e.key === "ArrowUp") mascotte.style.top = (top - 20) + "px";
    if (e.key === "ArrowDown") mascotte.style.top = (top + 20) + "px";

    checkCollision();
});

// --- Vérifier collisions ---
function checkCollision() {
    const mascotteRect = mascotte.getBoundingClientRect();

    // 🔹 Si mascotte ramasse un déchet
    if (currentWaste && !heldWaste) {
        const wasteRect = currentWaste.getBoundingClientRect();
        if (!(mascotteRect.right < wasteRect.left ||
              mascotteRect.left > wasteRect.right ||
              mascotteRect.bottom < wasteRect.top ||
              mascotteRect.top > wasteRect.bottom)) {
            // mascotte ramasse le déchet
            heldWaste = currentWaste.dataset.type;
            currentWaste.remove();
            currentWaste = null;

            // option visuelle : mettre une petite icône au-dessus de la mascotte
            mascotte.style.border = "3px solid orange";
        }
    }

    // 🔹 Si mascotte touche une poubelle
    ["bin-yellow","bin-blue","bin-green"].forEach(id => {
        const bin = document.getElementById(id);
        const binRect = bin.getBoundingClientRect();

        if (!(mascotteRect.right < binRect.left ||
              mascotteRect.left > binRect.right ||
              mascotteRect.bottom < binRect.top ||
              mascotteRect.top > binRect.bottom)) {
            
            if (heldWaste) {
                let correct = (
                    (heldWaste === "compost" && id === "bin-yellow") ||
                    (heldWaste === "papier" && id === "bin-blue") ||
                    (heldWaste === "plastique" && id === "bin-green")
                );
                if (correct) {
                    scoreLevel2++;
                    document.getElementById("score").textContent = "Score : " + scoreLevel2;
                }
                // libérer la mascotte
                heldWaste = null;
                mascotte.style.border = "none"; 
                spawnWaste(); // nouveau déchet
            }
        }
    });
}
 b  