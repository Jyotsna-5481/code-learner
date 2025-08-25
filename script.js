function startQuiz() {
    let score = 0;

    let q1 = prompt("What does HTML stand for?");
    if (q1 && q1.trim().toLowerCase() === "hypertext markup language") {
        score++;
    }

    let q2 = prompt("Which CSS property changes text color?");
    if (q2 && q2.trim().toLowerCase() === "color") {
        score++;
    }

    alert(`You scored ${score} out of 2`);
}
