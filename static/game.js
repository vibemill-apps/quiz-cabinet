const questions = [
    { q: "Which Trump cabinet member starred on 'The Real World: Boston'?", choices: ["Sean Duffy", "Pete Hegseth", "Dr. Oz", "Mike Pence"], answer: 0 },
    { q: "Which Trump cabinet member was a reality TV star on 'The Apprentice'?", choices: ["Donald Trump Jr.", "Kellyanne Conway", "Linda McMahon", "Elon Musk"], answer: 0 },
    { q: "Who hosted 'The Dr. Oz Show' before joining the cabinet?", choices: ["Mehmet Oz", "Phil McGraw", "Sanjay Gupta", "Andrew Wakefield"], answer: 0 },
    { q: "Which cabinet member was a professional wrestler and WWE executive?", choices: ["Linda McMahon", "Vince McMahon", "Hulk Hogan", "The Rock"], answer: 0 },
    { q: "Who was the first official member of Trump's second cabinet?", choices: ["Marco Rubio", "Scott Bessent", "Doug Burgum", "Brooke Rollins"], answer: 0 },
    { q: "Which cabinet member served as a Fox News host before joining?", choices: ["Pete Hegseth", "Tucker Carlson", "Sean Hannity", "Laura Ingraham"], answer: 0 },
    { q: "Which member has the new reality show 'The Great American Road Trip'?", choices: ["Sean Duffy", "Ben Carson", "Elaine Chao", "Mike Pompeo"], answer: 0 },
    { q: "Who was confirmed as Fed chair by the Senate in mid-2026?", choices: ["Kevin Warsh", "Jerome Powell", "Janet Yellen", "John Williams"], answer: 0 },
    { q: "Which cabinet member is known for controversial statements about vaccines?", choices: ["RFK Jr.", "Dr. Fauci", "Deborah Birx", "Scott Gottlieb"], answer: 0 },
    { q: "Which Trump cabinet pick was a former Democrat and criticized Trump before joining?", choices: ["Tulsi Gabbard", "Nikki Haley", "Rick Perry", "Jeff Sessions"], answer: 0 }
];

let currentQuestion = 0;
let score = 0;
const questionEl = document.getElementById('question-text');
const choicesEl = document.getElementById('choices');
const scoreEl = document.getElementById('score');
const gameOverEl = document.getElementById('game-over');
const finalScoreEl = document.getElementById('final-score');
const initialsInput = document.getElementById('initials');
const submitBtn = document.getElementById('submit-score');
const restartBtn = document.getElementById('restart');
const scoresList = document.getElementById('scores-list');

function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function loadQuestion() {
    if (currentQuestion >= questions.length) {
        gameOver();
        return;
    }
    const q = questions[currentQuestion];
    questionEl.textContent = q.q;
    choicesEl.innerHTML = '';
    q.choices.forEach((choice, index) => {
        const btn = document.createElement('button');
        btn.textContent = choice;
        btn.addEventListener('click', () => selectAnswer(index));
        choicesEl.appendChild(btn);
    });
}

function selectAnswer(index) {
    const q = questions[currentQuestion];
    if (index === q.answer) {
        score += 10;
        scoreEl.textContent = score;
    }
    currentQuestion++;
    loadQuestion();
}

function gameOver() {
    gameOverEl.style.display = 'block';
    finalScoreEl.textContent = score;
    loadLeaderboard();
}

async function loadLeaderboard() {
    try {
        const res = await fetch('/leaderboard');
        const data = await res.json();
        scoresList.innerHTML = '';
        data.forEach(entry => {
            const li = document.createElement('li');
            li.textContent = `${entry.name}: ${entry.score}`;
            scoresList.appendChild(li);
        });
    } catch (e) {
        console.error('Failed to load leaderboard');
    }
}

submitBtn.addEventListener('click', async () => {
    const name = initialsInput.value.trim().toUpperCase();
    if (name.length === 0) return;
    await fetch('/score', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, score })
    });
    loadLeaderboard();
});

restartBtn.addEventListener('click', () => {
    currentQuestion = 0;
    score = 0;
    scoreEl.textContent = '0';
    gameOverEl.style.display = 'none';
    loadQuestion();
});

// Start game
loadQuestion();
