import { updateStudentCount } from "./student-count.js";
import { saveStudents, loadStudents } from "./storage.js";

interface Student {
  id: number;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  city: string;
  course: string;
}

const students: Student[] = loadStudents();

const form = document.getElementById("studentForm") as HTMLFormElement;
const firstNameInput = document.getElementById("firstName") as HTMLInputElement;
const lastNameInput = document.getElementById("lastName") as HTMLInputElement;
const phoneInput = document.getElementById("phone") as HTMLInputElement;
const emailInput = document.getElementById("email") as HTMLInputElement;
const citySelect = document.getElementById("city") as HTMLSelectElement;
const courseSelect = document.getElementById("course") as HTMLSelectElement;
const studentList = document.getElementById("studentList") as HTMLElement;

function renderStudents(): void {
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

  const existingStudent = students.find(
    (student) => student.email === emailInput.value
  );

  if (existingStudent) {
    alert("ეს სტუდენტი უკვე რეგისტრირებულია");
    return;
  }

  const student: Student = {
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