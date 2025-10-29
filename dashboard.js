const questions = [
    { course: "CSC 280", title: "Fortran", session: "2022/2023" },
    { course: "MTH 120", title: "Calculus", session: "2021/2022" },
    { course: "CSC 396", title: "Automata Theory", session: "2023/2024" }
];

function loadCards(data) {
    const container = document.getElementById("questionCards");
    container.innerHTML = "";
    data.forEach(q => {
        container.innerHTML += `
        <div class="card">
        <h3>${q.course}</h3>
        <p>${q.title}</p>
        <p><strong>Session:</strong> ${q.session}</p>
        <button>Download</button>
       </div> `;
        
    });
}

function search() {
    const input = document.getElementById("searchInput").ariaValueMax.toLowerCase();
    const filtered = questions.filter(q =>
        q.course.toLowerCase().includes(input) ||
        q.title.toLowerCase().includes(input)
    );
    loadCards(filtered)
}

window.onload = () => loadCards(questions)