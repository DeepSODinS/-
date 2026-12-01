const student = {
    name: "Slavik",
    group: "Sit-B-21",
    score: 67
};

document.querySelector("#student-name").textContent = student.name;

document.querySelector("#student-group").textContent =
    `Группа: ${student.group}`;

document.querySelector("#student-score").textContent =
    `Баллы: ${student.score}`;

const studentStatus = document.querySelector("#student-status");

if (student.score >= 60) {
    studentStatus.textContent = "Тест сдан";
    studentStatus.classList.add("passed");
} else {
    studentStatus.textContent = "Тест не сдан";
    studentStatus.classList.add("failed");
}