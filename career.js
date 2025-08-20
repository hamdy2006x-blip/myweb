document.getElementById("quizForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let answers = {
    q1: "b",
    q2: "b",
    q3: "b",
    q4: "b",
    q5: "b"
  };

  let score = 0;
  let total = Object.keys(answers).length;

  for (let q in answers) {
    let selected = document.querySelector('input[name="${q}"]:checked');
    if (selected && selected.value === answers[q]) {
      score++;
    }
  }

  document.getElementById("result").innerHTML =
    <h3>You scored ${score} out of ${total}</h3>;
});