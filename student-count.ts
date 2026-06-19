export function updateStudentCount(count: number): void {
  const studentCount = document.getElementById("studentCount") as HTMLSpanElement;
  studentCount.textContent = String(count);
}