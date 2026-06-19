

const studentcount = document.getElementById("studentCount") as HTMLElement;

export function updateStudentCount(studentCount:number):void{
    studentcount.textContent = String(studentcount)
}


