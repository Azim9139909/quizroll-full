/* QuizRoll — home page: fill the subject list and start the quiz */

const subjectSelect = document.querySelector("#subject");
const gradeSelect = document.querySelector("#grade");
const startButton = document.querySelector("#start");

/* build the subject options from the question bank */
Object.keys(SUBJECTS).forEach(id => {
    const option = document.createElement("option");
    option.value = id;
    option.textContent = SUBJECTS[id].name;
    subjectSelect.appendChild(option);
});

/* a subject chosen on the Categories page arrives as ?subject=... */
const chosen = new URLSearchParams(location.search).get("subject");
if (SUBJECTS[chosen]) subjectSelect.value = chosen;

/* remember the last grade */
try {
    const saved = localStorage.getItem("quizroll-grade");
    if (saved) gradeSelect.value = saved;
} catch (e) { /* storage blocked: just use the default */ }

function saveGrade() {
    try { localStorage.setItem("quizroll-grade", gradeSelect.value); } catch (e) {}
}

startButton.addEventListener("click", () => {
    saveGrade();
    location.href = "quiz.html?subject=" + subjectSelect.value + "&grade=" + gradeSelect.value;
});

/* random subject, but for the chosen grade */
document.querySelector("#random").addEventListener("click", () => {
    saveGrade();
    location.href = "quiz.html?grade=" + gradeSelect.value;
});
