
const STORAGE_KEY = "quizCorner.quizzes";

const SEED_QUIZZES = [
    {
        title: "Fotboll",
        questions: [
            {
                text: "Hur många spelare är det på planen för ett lag i fotboll?",
                answers: ["9", "10", "11", "12"],
                correctAnswerIndex: 2
            },
            {
                text: "Vad kallas det när en spelare gör tre mål i en match?",
                answers: ["Triple", "Hat-trick", "Three-peat", "Goal Rush"],
                correctAnswerIndex: 1
            },
            {
                text: "Hur lång är en ordinarie fotbollsmatch",
                answers: ["60min", "65min", "85min", "90min"],
                correctAnswerIndex: 3
            },
            {
                text: "Vad kallas spelaren som får använda händerna inom straffområdet?",
                answers: ["Mittfältare", "Målvakt ", "Anfallare", "Back"],
                correctAnswerIndex: 1
            },
            {
                text: "Vad kallas pausen i mitten av en fotbollsmatch?",
                answers: ["Timeout", "Periodpaus", "Halvtid", "Overtime"],
                correctAnswerIndex: 2
            },
            {
                text: "Vad får en spelare om domaren visar ett rött kort?",
                answers: ["Utvisning ", " Fri spark", "Inkast", "Hörna"],
                correctAnswerIndex: 0
            },
            {
                text: "På vilken del av planen slås en hörna?",
                answers: ["Mittcirkeln", "Sidlinjen", "Straffpunkten", "Hörnflaggan"],
                correctAnswerIndex: 3
            },
            {
                text: "Vad heter det när en match slutar med samma antal mål för båda lagen?",
                answers: ["Vinst", "Sudden", "Oavgjort", "Förlust"],
                correctAnswerIndex: 2
            },
            {
                text: "På vilken del av planen slås en hörna?",
                answers: ["Mittcirkeln", "Sidlinjen", "Straffpunkten", "Hörnflaggan"],
                correctAnswerIndex: 3
            },
            {
                text: "Vem är världens bästa spelare?",
                answers: ["Jag", "Du", "Messi", "Ronaldo"],
                correctAnswerIndex: 0
            }

        ]
    },
    {
        title: "Mat",
        questions: [
            {
                text: "Vilken ingrediens används traditionellt för att göra guacamole?",
                answers: ["Tomat", "Avocado", "Potatis", "gurka"],
                correctAnswerIndex: 1
            },
            {
                text: "Vad är huvudingrediensen i shushi",
                answers: ["Ris", "Bröd", "Pasta", "Bönor"],
                correctAnswerIndex: 0
            },
            {
                text: "Vilken rätt är starkt förknippad med Sverige?",
                answers: ["Tacos", "Köttbullar", "Potatis", "Lasagne"],
                correctAnswerIndex: 1
            },
            {
                text: "Vilken av dessa är en pastaform?",
                answers: ["Bruschetta", "Ciabatta", "Mozzarella", "Spaghetti "],
                correctAnswerIndex: 3
            },
            {
                text: "Vad är huvudingredienserna i en klassisk pizza Margherita?",
                answers: ["Räkor, citron, dill", " Skinka, ananas, ost", "Tomatsås, ost, basilika", " Köttfärs, lök, tacosås"],
                correctAnswerIndex: 2
            },
            {
                text: "Vilken dryck kommer från vindruvor?",
                answers: ["Öl", "Vin", "Cider", "Lemonad"],
                correctAnswerIndex: 1
            },
            {
                text: "Vilket av följande är ett spannmål?",
                answers: ["Tomat", "Äpple", "Potatis", "ris"],
                correctAnswerIndex: 3
            },
            {
                text: "Vad är tofu gjort av?",
                answers: ["Sojabönor ", "Mjölk", "Ris", "Vete"],
                correctAnswerIndex: 0
            },
            {
                text: "Vilken av dessa rätter äts oftast kall?",
                answers: ["Grillad kyckling", "Pannkakor", "Sushi ", "Lasagne"],
                correctAnswerIndex: 2
            },
            {
                text: "Vad betyder det att maten är vegetarisk?",
                answers: ["Innehåller bara fisk", "Innehåller inget kött", "Är utan kryddor", "Är utan grönsaker"],
                correctAnswerIndex: 1
            },
        ]
    },
    {
        title: "Sverige",
        questions: [
            {
                text: "Vad heter sveriges huvudstad?",
                answers: ["Gothenburg", "Malmö", "Stockholm", "Uppsala"],
                correctAnswerIndex: 0
            },
            {
                text: "Vilken valuta används i sverige?",
                answers: ["Euro", "Krona", "Pound", "Dollar"],
                correctAnswerIndex: 1
            },
            {
                text: "Vilken är Sveriges nationaldag?",
                answers: [" 1 januari", "30 april", "24 december", "6 juni"],
                correctAnswerIndex: 3
            },
            {
                text: "Hur många stora landsdelar brukar man säga att Sverige har?",
                answers: ["2", "4", "3", "5"],
                correctAnswerIndex: 2
            },
            {
                text: "Vilket land gränsar Sverige till i väster?",
                answers: ["Finland", "Norge", "Danmark", "Estland"],
                correctAnswerIndex: 0
            },
            {
                text: "Vilken stad är Sveriges näst största?",
                answers: ["Malmö", "Linköping", "Göteborg ", "Uppsala"],
                correctAnswerIndex: 2
            },
            {
                text: "Vad kallas de tre traditionella landsdelarna i Sverige?",
                answers: [" Norrland, Svealand, Götaland", "Skåne, Dalarna, Lappland", "Västkusten, Östkusten, Inland", "Stockholm, Göteborg, Malmö"],
                correctAnswerIndex: 0
            },
            {
                text: "Ungefär hur många invånare har Sverige (runt 2024)?",
                answers: ["5 miljoner", "10.5 miljoner", "11 miljoner", "9.5 miljoner"],
                correctAnswerIndex: 1
            },
            {
                text: "När blev Sverige medlem i EU?",
                answers: ["1990", "2000", "1995", "2004"],
                correctAnswerIndex: 2
            },
            {
                text: "Vad betraktas som Sveriges nationaldjur?",
                answers: ["Björn", "Varg", "Örn", "Älg"],
                correctAnswerIndex: 0
            },


        ]
    }
];

function saveQuizzes(quizzes) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(quizzes));
}

function ensureSeedQuizzes(savedQuizzes) {
    // Enkel merge: om en seed-title saknas -> lägg till den.
    // (Ingen Create Quiz nu, men detta gör seed robust.)
    const result = Array.isArray(savedQuizzes) ? savedQuizzes.slice() : [];

    for (const seedQuiz of SEED_QUIZZES) {
        const exists = result.some(q => q && q.title === seedQuiz.title);
        if (!exists) {
            result.push(seedQuiz);
        }
    }

    return result;
}

function loadQuizzes() {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved === null) {
        // Första gången: spara seed direkt och använd den.
        saveQuizzes(SEED_QUIZZES);
        return SEED_QUIZZES.slice();
    }

    const parsed = JSON.parse(saved);
    const merged = ensureSeedQuizzes(parsed);

    // Om seed saknades av någon anledning, skriv tillbaka.
    saveQuizzes(merged);

    return merged;
}


let quizzes = loadQuizzes();

let loadedQuiz = null;
let currentQuestionIndex = 0;
let score = 0;
let hasAnswered = false;

// =====================
// DOM
// =====================
const allScreens = document.querySelectorAll(".screen");

const startQuizBtn = document.getElementById("startButton");

const chooseQuiz0Btn = document.getElementById("chooseQuiz0");
const chooseQuiz1Btn = document.getElementById("chooseQuiz1");
const chooseQuiz2Btn = document.getElementById("chooseQuiz2");
const backToStartBtn = document.getElementById("backToStartButton");

const playQuestionText = document.getElementById("questionText");
const scoreText = document.getElementById("scoreText");
const questionNumber = document.getElementById("questionNum");
const totalQuestions = document.getElementById("totalQuestions");

const answerButtons = [
    document.getElementById("answer1"),
    document.getElementById("answer2"),
    document.getElementById("answer3"),
    document.getElementById("answer4")
];

const finalScore = document.getElementById("finalScore");
const totalScore = document.getElementById("totalScore");
const restartBtn = document.getElementById("restartButton");

// =====================
// Screen helper
// =====================
function showScreen(screenId) {
    allScreens.forEach(el => el.classList.remove("active"));
    document.getElementById(screenId).classList.add("active");
}

// =====================
// Select quiz UI
// =====================
function renderQuizSelection() {
    // Säkerställ att det finns minst 3
    chooseQuiz0Btn.textContent = quizzes[0]?.title ?? "Quiz 1";
    chooseQuiz1Btn.textContent = quizzes[1]?.title ?? "Quiz 2";
    chooseQuiz2Btn.textContent = quizzes[2]?.title ?? "Quiz 3";

    chooseQuiz0Btn.disabled = !quizzes[0];
    chooseQuiz1Btn.disabled = !quizzes[1];
    chooseQuiz2Btn.disabled = !quizzes[2];
}

function startSelectedQuiz(index) {
    loadedQuiz = quizzes[index];

    currentQuestionIndex = 0;
    score = 0;
    hasAnswered = false;

    showScreen("quizScreen");
    renderQuestion();
}

// =====================
// Render + play loop
// =====================
function clearAnswerStyles() {
    answerButtons.forEach(btn => {
        btn.classList.remove("correct");
        btn.classList.remove("incorrect");
    });
}

function renderQuestion() {
    if (!loadedQuiz) return;

    const question = loadedQuiz.questions[currentQuestionIndex];

    hasAnswered = false;
    clearAnswerStyles();

    playQuestionText.textContent = question.text;

    for (let i = 0; i < answerButtons.length; i++) {
        answerButtons[i].textContent = question.answers[i];
    }

    questionNumber.textContent = String(currentQuestionIndex + 1);
    totalQuestions.textContent = String(loadedQuiz.questions.length);
    scoreText.textContent = "Score: " + score;
}

function finishQuiz() {
    finalScore.textContent = String(score);
    totalScore.textContent = String(loadedQuiz ? loadedQuiz.questions.length : 0);
    showScreen("resultScreen");
}

function goNext() {
    currentQuestionIndex++;

    if (!loadedQuiz) return;

    if (currentQuestionIndex >= loadedQuiz.questions.length) {
        finishQuiz();
        return;
    }

    renderQuestion();
}

function handleAnswerClick(clickedIndex) {
    if (!loadedQuiz) return;
    if (hasAnswered) return;

    hasAnswered = true;

    const question = loadedQuiz.questions[currentQuestionIndex];
    const correctIndex = question.correctAnswerIndex;

    // Markera (UI-feedback)
    answerButtons[correctIndex].classList.add("correct");

    if (clickedIndex === correctIndex) {
        score++;
    } else {
        answerButtons[clickedIndex].classList.add("incorrect");
    }

    scoreText.textContent = "Score: " + score;

    // Kort delay så användaren hinner se feedback
    setTimeout(goNext, 500);
}

// =====================
// Events
// =====================
startQuizBtn.addEventListener("click", function () {
    renderQuizSelection();
    showScreen("selectQuizScreen");
});

backToStartBtn.addEventListener("click", function () {
    showScreen("startScreen");
});

chooseQuiz0Btn.addEventListener("click", function () {
    startSelectedQuiz(0);
});

chooseQuiz1Btn.addEventListener("click", function () {
    startSelectedQuiz(1);
});

chooseQuiz2Btn.addEventListener("click", function () {
    startSelectedQuiz(2);
});

for (let i = 0; i < answerButtons.length; i++) {
    answerButtons[i].addEventListener("click", function () {
        handleAnswerClick(i);
    });
}

restartBtn.addEventListener("click", function () {
    loadedQuiz = null;
    currentQuestionIndex = 0;
    score = 0;
    hasAnswered = false;

    showScreen("startScreen");
});
