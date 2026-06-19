export function saveStudents(students) {
    localStorage.setItem("students", JSON.stringify(students));
}
export function loadStudents() {
    const savedStudents = localStorage.getItem("students");
    if (!savedStudents || savedStudents === "undefined") {
        return [];
    }
    try {
        return JSON.parse(savedStudents);
    }
    catch {
        return [];
    }
}
//# sourceMappingURL=storage.js.map