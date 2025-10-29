const questions = [
    { course: "CSC 394", title: "Operating Systems", dept: "CSC", session: "2023/2024" },
    { course: "MTH 250", title: "Linear Algebra", dept: "MTH", session: "2022/2023" },
    { course: "PHY 112", title: "Electromagnetism", dept: "PHY", session: "2021/2022" },
];
function renderQuestions(data) {
    const container = document.getElementById("questionsList");
    container.innerHTML = "";

    if (data.length === 0) {
        container.innerHTML = "<p>No results found.</p>";
        return;
    }

    data.forEach((q) => {
        container.innerHTML += `
        <div class="card">
                <h3>${q.course} - ${q.title}</h3>
                <p><strong>Department:</strong> ${q.dept}</p>
                <p><strong>Session:</strong> ${q.session}</p>
                <button>Download</button>

            </div>
            `;
    });
}
function filterQuestions() {
    const query = document.getElementById("searchQuery").value.toLowerCase();
    const dept = document.getElementById("departmentFilter").value;
    const session = document.getElementById("sessionFilter").value;
  
    const filtered = questions.filter((q) =>
      (q.title.toLowerCase().includes(query) || q.course.toLowerCase().includes(query)) &&
      (dept === "" || q.dept === dept) &&
      (session === "" || q.session === session)
    );
  
    renderQuestions(filtered);
  }
  
//   window.onload = () => renderQuestions(questions);