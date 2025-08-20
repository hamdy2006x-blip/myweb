document.getElementById("quizForm").addEventListener("submit", function(e){
  e.preventDefault();

  let score = 0;
  if(document.querySelector('input[name="q1"]:checked')?.value === "b") score++;
  if(document.querySelector('input[name="q2"]:checked')?.value === "b") score++;

  const result = document.getElementById("quizResult");
  if(score === 2){
    result.textContent = "Excellent! You got all answers correct 🎉";
    result.style.color = "green";
  } else {
    result.textContent = "You got " + score + "/2 correct. Try again!";
    result.style.color = "red";
  }
});

// Translate button (simple example)
document.getElementById("translateBtn").addEventListener("click", function(){
  alert("Translation feature coming soon!");
});

// Next button
document.querySelector(".next-btn").addEventListener("click", function(){
  window.location.href = "moms.html"; // الصفحة اللي بعدها
});