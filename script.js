/**
 * BRITISH MONARCHY - INTERACTIVE LOGIC
 * Includes: 10-Question Master Quiz & Flawless Memory Match Engine
 */

/* =======================================================
   1. MASTER QUIZ SYSTEM (10 Questions based on presentation)
   ======================================================= */
const proQuizData = [
    {
        question: "In what year did William the Conqueror win the Battle of Hastings?",
        options: ["1215", "1066", "1485", "1914"],
        correct: 1,
        explanation: "1066 is the year William the Conqueror changed English history by invading and introducing the feudal system."
    },
    {
        question: "Which King broke away from the Catholic Church to create the Church of England?",
        options: ["King John", "King George V", "King Henry VIII", "King Charles III"],
        correct: 2,
        explanation: "Henry VIII created the Church of England because the Pope refused to grant him a divorce from his first wife."
    },
    {
        question: "What is 'Royal Assent'?",
        options: ["The King's signature making a bill into a law", "The King's weekly meeting", "A military parade", "A royal palace"],
        correct: 0,
        explanation: "Royal Assent is the formal agreement of the monarch to a bill passed by Parliament, making it an official law."
    },
    {
        question: "Which Queen defeated the Spanish Armada in 1588?",
        options: ["Queen Anne", "Queen Victoria", "Queen Elizabeth I", "Queen Mary"],
        correct: 2,
        explanation: "Queen Elizabeth I, the 'Virgin Queen', famously defeated the Spanish Armada, securing England's power."
    },
    {
        question: "Which monarch ruled for the longest time in British history?",
        options: ["Queen Victoria", "King George III", "Queen Elizabeth II", "King Henry VIII"],
        correct: 2,
        explanation: "Queen Elizabeth II ruled for exactly 70 years and 214 days, the longest verified reign of any female monarch in history."
    },
    {
        question: "Where are the Crown Jewels kept safely?",
        options: ["Buckingham Palace", "Windsor Castle", "The Tower of London", "Westminster Abbey"],
        correct: 2,
        explanation: "The Crown Jewels, including the famous St Edward's Crown, are heavily guarded inside the Tower of London."
    },
    {
        question: "At its peak, how much of the Earth's land did the British Empire cover?",
        options: ["10%", "24%", "50%", "75%"],
        correct: 1,
        explanation: "At its height in the 1920s, the Empire covered approximately 24% (almost a quarter) of the Earth's total land area."
    },
    {
        question: "How many independent countries are in the modern Commonwealth?",
        options: ["15", "56", "100", "2"],
        correct: 1,
        explanation: "There are currently 56 independent member countries in the Commonwealth of Nations."
    },
    {
        question: "What is the name of the monarch's official birthday parade?",
        options: ["State Opening", "Magna Carta", "Changing of the Guard", "Trooping the Colour"],
        correct: 3,
        explanation: "Trooping the Colour is the massive military parade held every June to celebrate the monarch's official birthday."
    },
    {
        question: "Who do British soldiers swear their oath of loyalty to?",
        options: ["The Prime Minister", "The Parliament", "The Monarch (King/Queen)", "The General"],
        correct: 2,
        explanation: "The military swears allegiance directly to the King, who acts as the Commander-in-Chief of the Armed Forces."
    }
];

let currentQ = 0;
let quizScore = 0;

function startProQuiz() {
    currentQ = 0;
    quizScore = 0;
    document.getElementById('quiz-start-screen').classList.add('hidden');
    document.getElementById('quiz-end-screen').classList.add('hidden');
    document.getElementById('quiz-active-screen').classList.remove('hidden');
    renderQuestion();
}

function renderQuestion() {
    const data = proQuizData[currentQ];
    
    // Update UI Elements
    document.getElementById('question-text').innerText = `${currentQ + 1}. ${data.question}`;
    document.getElementById('progress-fill').style.width = `${((currentQ) / proQuizData.length) * 100}%`;
    document.getElementById('feedback-message').classList.add('hidden');
    document.getElementById('next-btn').classList.add('hidden');
    
    const optionsGrid = document.getElementById('options-grid');
    optionsGrid.innerHTML = ''; // Clear previous

    // Generate buttons
    data.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.className = 'opt-btn';
        btn.innerText = opt;
        btn.onclick = () => validateAnswer(index, btn);
        optionsGrid.appendChild(btn);
    });
}

function validateAnswer(selectedIndex, clickedBtn) {
    const data = proQuizData[currentQ];
    const allBtns = document.querySelectorAll('.opt-btn');
    const feedbackBox = document.getElementById('feedback-message');

    // Lock all buttons
    allBtns.forEach(btn => btn.disabled = true);

    if (selectedIndex === data.correct) {
        quizScore++;
        clickedBtn.classList.add('correct');
        feedbackBox.innerHTML = `<strong>Correct!</strong> ${data.explanation}`;
        feedbackBox.className = 'feedback-box correct';
    } else {
        clickedBtn.classList.add('wrong');
        allBtns[data.correct].classList.add('correct'); // Reveal the right answer
        feedbackBox.innerHTML = `<strong>Incorrect.</strong> The correct answer was: <em>${data.options[data.correct]}</em>. <br><br>${data.explanation}`;
        feedbackBox.className = 'feedback-box wrong';
    }

    // Update progress bar to full step
    document.getElementById('progress-fill').style.width = `${((currentQ + 1) / proQuizData.length) * 100}%`;
    document.getElementById('next-btn').classList.remove('hidden');
}

function nextProQuestion() {
    currentQ++;
    if (currentQ < proQuizData.length) {
        renderQuestion();
    } else {
        showQuizResults();
    }
}

function showQuizResults() {
    document.getElementById('quiz-active-screen').classList.add('hidden');
    document.getElementById('quiz-end-screen').classList.remove('hidden');
    document.getElementById('final-score').innerText = quizScore;
    
    const gradeText = document.getElementById('final-grade');
    if (quizScore === 10) gradeText.innerText = "Flawless! A perfect score for a Royal Historian.";
    else if (quizScore >= 7) gradeText.innerText = "Excellent work! You paid great attention to the presentation.";
    else if (quizScore >= 4) gradeText.innerText = "Good effort, but you should review the archives again.";
    else gradeText.innerText = "You need to study the history sections carefully!";
}

/* =======================================================
   2. ROYAL MEMORY MATCH ENGINE (Touch Optimized & Bug-Free)
   ======================================================= */
const symbolList = ['👑', '👑', '🏰', '🏰', '⚔️', '⚔️', '📜', '📜', '💂', '💂', '🇬🇧', '🇬🇧', '🛡️', '🛡️', '🐎', '🐎'];
let deck = [];
let card1 = null;
let card2 = null;
let boardLocked = false;
let pairsFound = 0;
let moveCount = 0;

function initMemoryGame() {
    const grid = document.getElementById('memory-grid');
    grid.innerHTML = '';
    
    // Reset variables
    deck = [...symbolList].sort(() => 0.5 - Math.random());
    card1 = null;
    card2 = null;
    boardLocked = false;
    pairsFound = 0;
    moveCount = 0;
    updateMoveCounter();

    // Create cards
    deck.forEach((symbol) => {
        const div = document.createElement('div');
        div.className = 'mem-card';
        div.dataset.val = symbol;
        div.innerText = symbol;
        div.addEventListener('click', handleCardFlip);
        grid.appendChild(div);
    });
}

function handleCardFlip() {
    if (boardLocked) return;
    if (this === card1) return; // Prevent double click

    this.classList.add('flipped');

    if (!card1) {
        card1 = this; // First click
        return;
    }

    // Second click
    card2 = this;
    moveCount++;
    updateMoveCounter();
    verifyCardMatch();
}

function verifyCardMatch() {
    const isMatch = card1.dataset.val === card2.dataset.val;

    if (isMatch) {
        card1.classList.add('matched');
        card2.classList.add('matched');
        card1.removeEventListener('click', handleCardFlip);
        card2.removeEventListener('click', handleCardFlip);
        pairsFound++;
        resetMatchState();

        if (pairsFound === symbolList.length / 2) {
            setTimeout(() => alert(`Victory! You found all Royal Symbols in ${moveCount} moves.`), 400);
        }
    } else {
        boardLocked = true; // Lock the board while cards flip back
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            resetMatchState();
        }, 1000);
    }
}

function resetMatchState() {
    card1 = null;
    card2 = null;
    boardLocked = false;
}

function updateMoveCounter() {
    document.getElementById('memory-moves').innerText = `Total Moves: ${moveCount}`;
}

// Initialize memory game when page loads
window.addEventListener('DOMContentLoaded', initMemoryGame);

/* SMOOTH SCROLLING NAV HIGHLIGHT (Bonus Professional Feature) */
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) {
        nav.style.background = 'rgba(10, 10, 12, 1)';
        nav.style.padding = '10px 5%';
    } else {
        nav.style.background = 'rgba(10, 10, 12, 0.95)';
        nav.style.padding = '15px 5%';
    }
});