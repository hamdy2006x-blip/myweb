function checkQuiz1() {
  let score = 0;
  if (document.querySelector('input[name="q1"]:checked')?.value === "a") score++;
  if (document.querySelector('input[name="q2"]:checked')?.value === "b") score++;
  if (document.querySelector('input[name="q3"]:checked')?.value === "c") score++;
  if (document.querySelector('input[name="q4"]:checked')?.value === "a") score++;
  if (document.querySelector('input[name="q5"]:checked')?.value === "c") score++;
  document.getElementById("result1").innerText = "Your score: " + score + "/5";
}

function checkQuiz2() {
  let score = 0;
  if (document.querySelector('input[name="q6"]:checked')?.value === "a") score++;
  if (document.querySelector('input[name="q7"]:checked')?.value === "a") score++;
  if (document.querySelector('input[name="q8"]:checked')?.value === "a") score++;
  if (document.querySelector('input[name="q9"]:checked')?.value === "c") score++;
  if (document.querySelector('input[name="q10"]:checked')?.value === "a") score++;
  document.getElementById("result2").innerText = "Your score: " + score + "/5";
}