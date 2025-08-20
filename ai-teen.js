// Next Button
document.getElementById("nextBtn").addEventListener("click", function() {
    window.scrollBy({
        top: window.innerHeight,
        left: 0,
        behavior: 'smooth'
    });
});

// Translate Button (English <-> Arabic)
let translated = false;
document.getElementById("translateBtn").addEventListener("click", function() {
    const paragraphs = document.querySelectorAll(".lesson-card p");
    paragraphs.forEach(p => {
        if (!translated) {
            p.innerText = "البرمجة هي عملية إنشاء تعليمات تُخبر الكمبيوتر بكيفية أداء مهمة. ستتعلمي الأساسيات هنا مثل المتغيرات، الحلقات، والشروط.";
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