export function saveStudents(students: any[]): void {
    localStorage.setItem("students", JSON.stringify(students));
}

export function loadStudents(): any[] {
    const savedStudents = localStorage.getItem("students");


    if (!savedStudents || savedStudents === "undefined") {
        return [];
    }

    try {
        return JSON.parse(savedStudents);
    } catch {
      
        return [];
    }
}