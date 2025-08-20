// Next button scroll
document.getElementById("nextBtn").addEventListener("click", () => {
    window.scrollBy({ top: window.innerHeight, left: 0, behavior: 'smooth' });
});

// Translate button
let translated = false;
document.getElementById("translateBtn").addEventListener("click", () => {
    const paragraphs = document.querySelectorAll(".trainer-card p, .training-card p");
    paragraphs.forEach(p => {
        if(!translated){
            p.innerText = "This is a placeholder translation for training content.";
        } else {
            p.innerText = p.getAttribute("data-original") || p.innerText;
        }
    });
    translated = !translated;
});

// Store original text
document.querySelectorAll(".trainer-card p, .training-card p").forEach(p => {
    p.setAttribute("data-original", p.innerText);
});