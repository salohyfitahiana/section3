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
  { q: "Quelle est la principale source d’eau potable à Madagascar ?", answers: ["L’eau de mer", "L’eau des rivières et puits", "L’eau de pluie"], correct: 1 },
  { q: "Pourquoi faut-il protéger les forêts ?", answers: ["Pour avoir de l’ombre et de l’air pur", "Pour couper tous les arbres", "Pour chasser les oiseaux"], correct: 0 },
  { q: "Quelle action gaspille le plus d’eau ?", answers: ["Prendre une douche rapide", "Laisser un robinet ouvert", "Utiliser un seau pour se laver"], correct: 1 },
  { q: "Comment économiser l’eau à la maison ?", answers: ["Réparer les fuites", "Laisser couler l’eau toute la journée", "Se laver dans la rivière"], correct: 0 },
  { q: "Pourquoi éviter de jeter des déchets dans la rivière ?", answers: ["Pour garder l’eau propre", "Pour nourrir les poissons avec du plastique", "Pour changer la couleur de l’eau"], correct: 0 },
  { q: "Quand il pleut, que peut-on faire pour économiser de l’eau ?", answers: ["Récupérer l’eau de pluie pour arroser", "Ouvrir tous les robinets", "Laisser l’eau s’écouler"], correct: 0 },
  { q: "Quelle plante aide à protéger les sols contre l’érosion ?", answers: ["Riz", "Bambou", "Rose"], correct: 1 },
  { q: "Pourquoi faut-il replanter des arbres ?", answers: ["Pour avoir du bois et de l’air pur", "Pour cacher les maisons", "Pour attirer les moustiques"], correct: 0 },
  { q: "Quelle est la meilleure heure pour arroser le jardin ?", answers: ["Midi", "Matin ou soir", "Pendant la nuit"], correct: 1 },
  { q: "Vrai ou Faux : L’eau est une ressource infinie.", answers: ["Vrai", "Faux"], correct: 1 },
  { q: "Comment protéger les animaux sauvages ?", answers: ["Ne pas les chasser", "Détruire leur habitat", "Les enfermer inutilement"], correct: 0 },
  { q: "Pourquoi éviter les feux de brousse ?", answers: ["Pour protéger la faune et la flore", "Pour avoir de la fumée", "Pour brûler tout"], correct: 0 },
  { q: "Que faire si tu vois une fuite d’eau dans la rue ?", answers: ["L’ignorer", "Prévenir un adulte ou la commune", "Jouer avec"], correct: 1 },
  { q: "Quelle est la couleur de l’eau propre ?", answers: ["Transparente", "Marron", "Rouge"], correct: 0 },
  { q: "Vrai ou Faux : En protégeant l’eau, on protège aussi la santé des gens.", answers: ["Vrai", "Faux"], correct: 0 },
  { q: "Quelle action favorise l’économie d’eau au robinet ?", answers: ["Laisser couler l’eau pendant le brossage des dents", "Fermer le robinet pendant le brossage des dents", "Utiliser un tuyau en continu"], correct: 1 },
  { q: "Quelle pratique peut aider à réduire la consommation d’eau dans la cuisine ?", answers: ["Utiliser un lave-vaisselle efficace et le faire tourner uniquement plein", "Faire tourner le lave-vaisselle à moitié vide", "Laver chaque assiette séparément"], correct: 0 },
  { q: "Quel est le geste le plus éco-responsable pour économiser l'eau ?", answers: ["Prendre un bain", "Prendre une douche plutôt qu'un bain", "Laisser couler l’eau"], correct: 1 }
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
    alert("🎉 Bravo ! Tu passes au niveau suivant 🎉!");
}

// Liaison bouton retour à la fonction goBack
document.getElementById("backScreen3").addEventListener("click", goBack);
