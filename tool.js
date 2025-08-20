// Next Button scroll
document.getElementById("nextBtn").addEventListener("click", function() {
    window.scrollBy({
        top: window.innerHeight,
        left: 0,
        behavior: 'smooth'
    });
});

// Translate Button (English <-> Original)
let translated = false;
document.getElementById("translateBtn").addEventListener("click", function() {
    const paragraphs = document.querySelectorAll(".lesson-card p");
    paragraphs.forEach(p => {
        if (!translated) {
            p.innerText = "Learn how AI tools can increase efficiency, automate tasks, and improve workflow at work.";
        } else {
            p.innerText = p.getAttribute("data-original") || p.innerText;
        }
    });
    translated = !translated;
});

// Store original text
document.querySelectorAll(".lesson-card p").forEach(p => {
    p.setAttribute("data-original", p.innerText);
});

// Quiz checking
const answers = ["chatgpt", "automation", "data analysis"];
document.getElementById("checkQuiz").addEventListener("click", function() {
    const inputs = document.querySelectorAll(".quiz-card input");
    let score = 0;
    inputs.forEach((input, index) => {
        const userAnswer = input.value.toLowerCase();
        if (userAnswer.includes(answers[index].split("/")[0])) {
            score++;
        }
    });
    document.getElementById("quiz-result").innerText = 'You got ${score} out of ${answers.length} correct! 🎯';
});