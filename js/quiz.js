/* QuizRoll — quiz page logic */

const LEVEL_LABELS = { junior: "Grades 1–6", senior: "Grades 7–11", all: "All grades" };

/* ---------- helpers ---------- */

function shuffle(list) {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function randomItem(list) {
    return list[Math.floor(Math.random() * list.length)];
}

function savedGrade() {
    try {
        return Number(localStorage.getItem("quizroll-grade")) || null;
    } catch (e) {
        return null;
    }
}

/* ---------- read the address bar ---------- */

const params = new URLSearchParams(location.search);
let subjectId = params.get("subject");
let grade = Number(params.get("grade"));
const isRandom = !SUBJECTS[subjectId];

if (isRandom) subjectId = randomItem(Object.keys(SUBJECTS));
if (!(grade >= 1 && grade <= 11)) grade = savedGrade() || Math.ceil(Math.random() * 11);

const subject = SUBJECTS[subjectId];
const set = getQuestionSet(subjectId, grade);

/* each question gets its answers shuffled; correct answer is remembered */
const questions = shuffle(set.questions).map(item => ({
    text: item.q,
    correct: item.a[0],
    answers: shuffle(item.a)
}));

/* ---------- page elements ---------- */

const quizBox = document.querySelector(".quiz");
const subjectLine = document.querySelector(".quiz__subject");
const progressText = document.querySelector(".quiz__progress");
const progressFill = document.querySelector(".quiz__bar-fill");
const questionText = document.querySelector(".quiz__question");
const answersBox = document.querySelector(".quiz__answers");
const nextButton = document.querySelector(".quiz__next");

let current = 0;
let score = 0;

document.title = subject.name + " quiz - QuizRoll";
subjectLine.textContent = (isRandom ? "🎲 " : "") + subject.emoji + " " + subject.name + " · " + LEVEL_LABELS[set.level];

/* ---------- show one question ---------- */

function showQuestion() {
    const item = questions[current];

    progressText.textContent = "Question " + (current + 1) + " of " + questions.length;
    progressFill.style.width = (current / questions.length) * 100 + "%";
    questionText.textContent = item.text;

    answersBox.innerHTML = "";
    item.answers.forEach(answer => {
        const button = document.createElement("button");
        button.className = "quiz__answer";
        button.textContent = answer;
        button.addEventListener("click", () => chooseAnswer(button, answer));
        answersBox.appendChild(button);
    });

    nextButton.disabled = true;
    nextButton.textContent = current === questions.length - 1 ? "See result" : "Next";
}

/* ---------- check the answer ---------- */

function chooseAnswer(clicked, answer) {
    const item = questions[current];
    const buttons = answersBox.querySelectorAll(".quiz__answer");

    buttons.forEach(button => {
        button.disabled = true;
        if (button.textContent === item.correct) button.classList.add("quiz__answer--correct");
    });

    if (answer === item.correct) {
        score++;
    } else {
        clicked.classList.add("quiz__answer--wrong");
    }

    nextButton.disabled = false;
    nextButton.focus();
}

nextButton.addEventListener("click", () => {
    current++;
    if (current < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

/* ---------- final score ---------- */

function showResult() {
    const percent = score / questions.length;
    let message = "Keep practising — you'll get there!";
    if (percent === 1) message = "Perfect score! 🏆";
    else if (percent >= 0.8) message = "Excellent work! 🎉";
    else if (percent >= 0.5) message = "Good job! 👍";

    const again = "quiz.html?subject=" + subjectId + "&grade=" + grade;

    quizBox.innerHTML = `
        <p class="quiz__subject">${subject.emoji} ${subject.name} · ${LEVEL_LABELS[set.level]}</p>
        <h2 class="quiz__question">Your score</h2>
        <p class="quiz__score">${score} / ${questions.length}</p>
        <p class="quiz__message">${message}</p>
        <div class="quiz__actions">
            <a class="button" href="${again}">Play again</a>
            <a class="button button--yellow" href="quiz.html">🎲 Random quiz</a>
            <a class="button button--light" href="categories.html">All subjects</a>
        </div>
    `;
}

showQuestion();
