import { updateStudentCount } from "./student-count.js";
import { saveStudents, loadStudents } from "./storage.js";
const students = loadStudents();
const form = document.getElementById("studentForm");
const firstNameInput = document.getElementById("firstName");
const lastNameInput = document.getElementById("lastName");
const phoneInput = document.getElementById("phone");
const emailInput = document.getElementById("email");
const citySelect = document.getElementById("city");
const courseSelect = document.getElementById("course");
const studentList = document.getElementById("studentList");
function renderStudents() {
    studentList.innerHTML = "";
    students.forEach((student) => {
        studentList.innerHTML += `
      <div class="student-card">
        <h3>#${student.id} ${student.firstName} ${student.lastName}</h3>
        <p>${student.phone}</p>
        <p>${student.email}</p>
        <p>${student.city}</p>
        <p>${student.course}</p>
      </div>
    `;
    });
    updateStudentCount(students.length); // ← count განახლდება ყოველი render-ისას
}
form.addEventListener("submit", (event) => {
    event.preventDefault();
    const existingStudent = students.find((student) => student.email === emailInput.value);
    if (existingStudent) {
        alert("ეს სტუდენტი უკვე რეგისტრირებულია");
        return;
    }
    const student = {
        id: students.length + 1,
        firstName: firstNameInput.value,
        lastName: lastNameInput.value,
        phone: phoneInput.value,
        email: emailInput.value,
        city: citySelect.value,
        course: courseSelect.value,
    };
    students.push(student);
    saveStudents(students);
    renderStudents();
    form.reset();
});
// ← გვერდის ჩატვირთვისას LocalStorage-დან სტუდენტები გამოჩნდება
renderStudents();
//# sourceMappingURL=app.js.map