let attempt = 0;
let secretNumber = Math.floor(Math.random() * 80) + 1;
let maxAttempt = 5;
document.getElementById('attempts').textContent = "Attempts";


function check() {
    const guess = parseInt(document.getElementById('guess').value);
    const message = document.getElementById('message');
    
        attempt++;

    if (guess === secretNumber) {
        message.textContent = "You are CORRECT!";
        message.style.color = 'green';
    }

    else if (guess < secretNumber) {
        message.textContent = "Too low, try again!";
        message.style.color = 'red';

    }
    else {
        message.textContent = "Too high, try again!";
        message.style.color = 'blue';
    }
    document.getElementById('attempts').textContent = `Attempts:  ${attempt}`;

    if(attempt>= maxAttempt)
    {
        message.textContent = "You lost!";
        message.style.color = 'black';
        document.getElementById('restartBtn').style.display = "block";

    }
    


}
function restartGame() {
    attempt = 0;
    secretNumber = Math.floor(Math.random() * 80) + 1;

    document.getElementById('attempts').textContent = "Attempts";
    document.getElementById('message').textContent = "";
    document.getElementById('guess').value = "";
     document.getElementById('restartBtn').style.display = "none";



}
