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
  { q: "Que signifie 'consommer de façon responsable' ?", answers: ["Acheter le plus possible", "Utiliser ce dont on a besoin et éviter le gaspillage", "Tout jeter après usage"], correct: 1 },
  { q: "Pourquoi faut-il éteindre la lumière en quittant une pièce ?", answers: ["Pour économiser l’électricité", "Pour éviter la poussière", "Pour chauffer la pièce"], correct: 0 },
  { q: "Quel est le meilleur moment pour arroser les plantes ?", answers: ["En plein midi", "Le matin ou le soir", "Pendant la pluie"], correct: 1 },
  { q: "Si ton téléphone est chargé à 100 %, que dois-tu faire ?", answers: ["Le laisser branché", "Le débrancher", "Le mettre au soleil"], correct: 1 },
  { q: "Pourquoi faut-il acheter des produits locaux ?", answers: ["Parce qu’ils viennent de loin", "Pour soutenir les producteurs du pays", "Parce qu’ils sont gratuits"], correct: 1 },
  { q: "Que faire avec des vêtements encore en bon état mais que tu ne portes plus ?", answers: ["Les brûler", "Les jeter à la poubelle", "Les donner à quelqu’un"], correct: 2 },
  { q: "Quand tu pars à l’école, que fais-tu avec les appareils électriques ?", answers: ["Je les laisse allumés", "Je les éteins", "Je les cache"], correct: 1 },
  { q: "Quel geste simple économise de l’eau ?", answers: ["Se brosser les dents avec le robinet ouvert", "Se brosser les dents en fermant le robinet", "Utiliser un tuyau d’arrosage en permanence"], correct: 1 },
  { q: "Pourquoi éviter le gaspillage alimentaire ?", answers: ["Pour économiser de l’argent et réduire les déchets", "Pour remplir la poubelle", "Pour nourrir les insectes"], correct: 0 },
  { q: "Comment économiser du papier à l’école ?", answers: ["Écrire sur les deux faces d’une feuille", "Utiliser beaucoup de brouillons", "Jeter les cahiers"], correct: 0 },
  { q: "Choisis le bon exemple de consommation responsable :", answers: ["Acheter des sacs réutilisables", "Utiliser un sac plastique chaque jour", "Laisser les emballages dans la nature"], correct: 0 },
  { q: "Pourquoi réparer un objet cassé plutôt que d’en acheter un nouveau ?", answers: ["Pour économiser et réduire les déchets", "Pour dépenser plus", "Pour s’ennuyer"], correct: 0 },
  { q: "Que peux-tu utiliser à la place d’une bouteille plastique jetable ?", answers: ["Une gourde réutilisable", "Une nouvelle bouteille chaque jour", "Une tasse en papier"], correct: 0 },
  { q: "En allant au marché, quel sac faut-il privilégier ?", answers: ["Sac plastique à usage unique", "Sac en tissu", "Sac jetable"], correct: 1 },
  { q: "Vrai ou Faux : Consommer de façon responsable aide à protéger la planète.", answers: ["Vrai", "Faux"], correct: 0 },
  { q: "Lequel de ces gestes réduit le plus les déchets ménagers ?", answers: ["Jeter à la poubelle", "Recycler et composter les déchets", "Brûler les déchets"], correct: 1 },
  { q: "Quel est le meilleur moyen de réduire la consommation d’énergie à la maison ?", answers: ["Laisser les appareils en veille", "Remplacer les ampoules par des LEDs et débrancher les appareils inutilisés", "Utiliser uniquement des bougies"], correct: 1 },
  { q: "Quelle option est la plus économe en énergie et en émissions de CO2 pour les trajets urbains courts ?", answers: ["Prendre la voiture", "Mobilité active (vélo, marche) ou transports en commun", "Utiliser une moto"], correct: 1 },
  { q: "Le covoiturage permet de :", answers: ["Partager les frais et réduire les émissions", "Voyager seul", "Consommer plus de carburant"], correct: 0 },
  { q: "Pour les trajets longue distance, quelle alternative est la plus éco-responsable ?", answers: ["Avion", "Train", "Voiture individuelle"], correct: 1 },
  { q: "Qu’est-ce qui peut améliorer l’empreinte carbone d’un véhicule ?", answers: ["Conduite fluide, maintenance régulière et pneus correctement gonflés", "Ignorer les révisions", "Rouler vite et freiner fort"], correct: 0 },
  { q: "Quel geste pour réduire l’impact des outils électroniques ?", answers: ["Changer d’appareil chaque année", "Prolonger la durée de vie des appareils et les recycler correctement en fin de vie", "Les jeter dans la nature"], correct: 1 },
  { q: "Le minimalisme numérique peut aider à :", answers: ["Réduire l’empreinte liée au stockage et au transfert de données", "Multiplier les appareils électroniques", "Stocker inutilement"], correct: 0 },
  { q: "Le choix d’achats local et de saison contribue à :", answers: ["Augmenter la pollution", "Réduire les émissions liées au transport et soutenir l’économie locale", "Encourager les importations"], correct: 1 },
  { q: "Les vêtements durables et réparables réduisent :", answers: ["Les déchets et l’empreinte écologique", "La créativité", "La diversité de choix"], correct: 0 },
  { q: "Quel sentiment est le plus utile pour adopter des gestes éco-responsables ?", answers: ["La curiosité et la responsabilisation", "La peur", "L’indifférence"], correct: 0 },
  { q: "Que signifie être éco-responsable ?", answers: ["Adopter des comportements qui respectent l'environnement", "Consommer sans limites", "Ignorer la pollution"], correct: 0 },
  { q: "Pourquoi est-il important de réduire sa consommation de viande ?", answers: ["Pour diminuer les émissions de gaz à effet de serre liées à l'élevage", "Pour avoir plus de plastique", "Parce que c’est gratuit"], correct: 0 },
  { q: "Quel moyen de transport est le plus éco-responsable ?", answers: ["Le vélo", "La voiture individuelle", "L’avion"], correct: 0 },
  { q: "Que signifie le terme 'déchet zéro' ?", answers: ["Ne produire aucun déchet ou en produire très peu", "Remplir la poubelle", "Brûler les déchets"], correct: 0 },
  { q: "Comment réduire la consommation d'énergie à la maison ?", answers: ["En éteignant les lumières quand on quitte une pièce", "En laissant les lumières allumées", "En branchant tous les appareils"], correct: 0 },
  { q: "Quel est le bon moyen de limiter l'usage du plastique ?", answers: ["Utiliser des sacs réutilisables", "Utiliser un sac plastique chaque jour", "Jeter du plastique dans la nature"], correct: 0 }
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
