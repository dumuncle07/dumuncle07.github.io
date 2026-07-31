/* ===========================================================
   SELECT HTML ELEMENTS

   Store references to HTML elements so JavaScript can
   interact with them later. These include navigation
   buttons, pages, quiz elements, game objects and audio.
=========================================================== */

const homeBtn = document.querySelector("#homeBtn");
const exploreBtn = document.querySelector("#exploreBtn");
const historyBtn = document.querySelector("#historyBtn");
const attractionBtn = document.querySelector("#attractionBtn");
const quizBtn = document.querySelector("#quizBtn");
const gameBtn = document.querySelector("#gameBtn");

var allpages = document.querySelectorAll(".page");

const attractionContainer = document.querySelector(".attraction-container");
const historyPage = document.querySelector("#history-page");

const submitQuiz = document.querySelector("#submitQuiz");
const resetQuiz = document.querySelector("#resetQuiz");
const quizResult = document.querySelector("#quiz-result");

const gameArea = document.querySelector("#gameArea");

const bubbleTea = document.querySelector("#bubbleTea");
const pineappleCake = document.querySelector("#pineappleCake");
const beefNoodles = document.querySelector("#beefNoodles");
const bomb = document.querySelector("#bomb");

const yum = document.querySelector("#yum");

const scoreText = document.querySelector("#scoreText");
const startGameBtn = document.querySelector("#startGameBtn");
const timerText = document.querySelector("#timerText");

const leftBtn = document.querySelector("#leftBtn");
const rightBtn = document.querySelector("#rightBtn");

const bgMusic = document.querySelector("#bgMusic");
const musicBtn = document.querySelector("#musicBtn");

/* ===========================================================
   PAGE FUNCTIONS

   These functions create a single-page website.
   Only one page is visible at any time.
=========================================================== */

/* Hide every page before displaying a new page. */
function hideAll() {

    // Loop through every page section and hide it
    for (let onepage of allpages) {

        onepage.style.display = "none";

    }

}

/* Display the selected page and scroll
   back to the top for better user experience. */
function show(pages) {

    // Hide all pages first
    hideAll();

    // Find the page that should be displayed
    let onepage = document.querySelector("#" + pages);

    // Display only the selected page
    onepage.style.display = "block";

    // Automatically scroll to the top
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

/* ===========================================================
   NAVIGATION BUTTONS

   Each button opens one page of the website.
=========================================================== */

homeBtn.addEventListener("click", function () {

    show("home-page");

});

exploreBtn.addEventListener("click", function () {

    show("history-page");

});

historyBtn.addEventListener("click", function () {

    show("history-page");

});

attractionBtn.addEventListener("click", function () {

    show("attraction-page");

});

quizBtn.addEventListener("click", function () {

    show("quiz-page");

});

gameBtn.addEventListener("click", function () {

    show("game-page");

});

// Hide every page first
hideAll();

// Display the Home page when the website loads
show("home-page");

/* ===========================================================
   MOBILE HAMBURGER MENU

   The hamburger menu is shown on smaller screens.
   Clicking it will show or hide the navigation menu.
=========================================================== */

const hamBtn = document.querySelector("#ham-menu");
const menuItemsList = document.querySelector("nav ul");

// Listen for clicks on the hamburger button
hamBtn.addEventListener("click", toggleMenus);

/* Toggle the visibility of the mobile menu */
function toggleMenus() {

    // Add or remove the CSS class that displays the menu
    menuItemsList.classList.toggle("menuShow");

    // Change the button text depending on the menu state
    if (menuItemsList.classList.contains("menuShow")) {

        hamBtn.innerHTML = "Close Menu";

    }
    else {

        hamBtn.innerHTML = "Open Menu";

    }

}

/* ===========================================================
   EVENT DELEGATION - HISTORY PAGE

   Instead of attaching an event listener to every
   History button, one listener is attached to the
   parent container. This is called Event Delegation.
=========================================================== */

historyPage.addEventListener("click", function (event) {

    // Check if the History button was clicked
    if (event.target.classList.contains("history-btn")) {

        // Find the hidden information directly below the button
        let info = event.target.nextElementSibling;

        // Show or hide the extra information
        info.classList.toggle("hidden");

    }

});

/* ===========================================================
   EVENT DELEGATION - ATTRACTIONS PAGE

   One event listener controls every "Learn More"
   button inside the attraction cards.
=========================================================== */

attractionContainer.addEventListener("click", function (event) {

    // Check whether a Learn More button was clicked
    if (event.target.classList.contains("learn-more-btn")) {

        // Find the attraction card that contains the button
        let card = event.target.parentElement;

        // Locate the hidden description inside the card
        let info = card.querySelector(".more-info");

        // Show or hide the information
        info.classList.toggle("hidden");

    }

});

/* ===========================================================
   QUIZ

   Users answer five questions about Taiwan.
   JavaScript checks the answers, calculates
   the score and displays suitable feedback.
=========================================================== */

// Listen for button clicks
submitQuiz.addEventListener("click", checkQuiz);
resetQuiz.addEventListener("click", resetQuizForm);

/* Check the quiz answers */
function checkQuiz() {

    // Store the player's score
    let score = 0;

    // Find the selected answer for each question
    let q1Ans = document.querySelector("input[name='q1']:checked");
    let q2Ans = document.querySelector("input[name='q2']:checked");
    let q3Ans = document.querySelector("input[name='q3']:checked");
    let q4Ans = document.querySelector("input[name='q4']:checked");
    let q5Ans = document.querySelector("input[name='q5']:checked");

    // Stop the quiz if any question has not been answered
    if (!q1Ans || !q2Ans || !q3Ans || !q4Ans || !q5Ans) {

        quizResult.innerHTML = "Please answer all questions!";

        return;

    }

    // Store each selected answer
    let q1 = q1Ans.value;
    let q2 = q2Ans.value;
    let q3 = q3Ans.value;
    let q4 = q4Ans.value;
    let q5 = q5Ans.value;

    // Compare each answer with the correct answer
    if (q1 == "Taipei") {

        score++;

    }

    if (q2 == "Sun Moon Lake") {

        score++;

    }

    if (q3 == "Gold Mining") {

        score++;

    }

    if (q4 == "Mandarin Chinese") {

        score++;

    }

    if (q5 == "Taipei 101") {

        score++;

    }

    // Display the score
    quizResult.innerHTML = "You scored " + score + " / 5";

    // Give different feedback depending on the score
    if (score == 5) {

        quizResult.innerHTML = "🏆 5/5 - Excellent! You're a Taiwan expert!";

        // Play the confetti animation
        launchConfetti();

    }

    if (score == 4) {

        quizResult.innerHTML = "🌟 4/5 - Great job!";

    }

    if (score == 3) {

        quizResult.innerHTML = "👍 3/5 - Good effort!";

    }

    if (score <= 2) {

        quizResult.innerHTML = "📚 0-2/5 - Keep exploring Taiwan and try again!";

    }

}

/* Reset the quiz so the player can try again */
function resetQuizForm() {

    // Find every radio button
    let allAnswers = document.querySelectorAll("input[type='radio']");

    // Uncheck every selected answer
    for (let oneAnswer of allAnswers) {

        oneAnswer.checked = false;

    }

    // Clear the score message
    quizResult.innerHTML = "";

}

/* ===========================================================
   CONFETTI ANIMATION

   These functions create a simple celebration effect
   when the player scores full marks in the quiz.
=========================================================== */

/* Remove one confetti emoji after its animation ends. */
function removeConfetti(confetti) {

    confetti.remove();

}

/* Create multiple confetti emojis with random positions
   and animation delays. */
function launchConfetti() {

    // List of emojis used as confetti
    const emojis = ["🎉", "🎊", "✨", "⭐"];

    // Create 30 confetti pieces
    for (let i = 0; i < 30; i++) {

        // Create a new HTML element
        let confetti = document.createElement("div");

        // Apply the CSS animation class
        confetti.className = "confetti";

        // Randomly choose one emoji
        confetti.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];

        // Give every emoji a random horizontal position
        confetti.style.left = Math.random() * window.innerWidth + "px";

        // Start each animation at a slightly different time
        confetti.style.animationDelay = Math.random() + "s";

        // Display the confetti
        document.body.appendChild(confetti);

        // Remove it after 3 seconds
        setTimeout(removeConfetti, 3000, confetti);

    }

}

/* ===========================================================
   DARK MODE

   Toggle between light mode and dark mode by
   adding or removing a CSS class.
=========================================================== */

const darkModeBtn = document.querySelector("#darkModeBtn");

// Listen for clicks on the dark mode button
darkModeBtn.addEventListener("click", toggleDarkMode);

/* Switch between light mode and dark mode */
function toggleDarkMode() {

    // Add or remove the darkMode CSS class
    document.body.classList.toggle("darkMode");

    // Change the button icon to match the current mode
    if (document.body.classList.contains("darkMode")) {

        darkModeBtn.innerHTML = "☀️";

    }
    else {

        darkModeBtn.innerHTML = "🌙";

    }

}

/* ===========================================================
   GAME VARIABLES

   These variables store the player's position,
   falling object positions, movement speed,
   score and timer throughout the game.
=========================================================== */

// Player score
let gameScore = 0;

// Player's horizontal position
let yumX = 300;

// Bubble Tea position
let bubbleX = 200;
let bubbleY = 70;

// Pineapple Cake position
let pineappleX = 100;
let pineappleY = 70;

// Beef Noodles position
let noodleX = 300;
let noodleY = 70;

// Bomb position
let bombX = 450;
let bombY = 70;

// Falling speed of each object
let bubbleSpeed = 4;
let pineappleSpeed = 6;
let noodleSpeed = 5;
let bombSpeed = 8;

// Variables used for timed events
let gameTimer;
let timeLeft = 20;
let countdown;

// Start the game when the button is clicked
startGameBtn.addEventListener("click", startGame);

/* ===========================================================
   START GAME

   Reset the entire game before each round.

   - Reset score
   - Reset timer
   - Place player back to the centre
   - Randomise food positions
   - Start the game loop
=========================================================== */

function startGame() {

    // Reset score
    gameScore = 0;
    scoreText.innerHTML = "Score: 0";

    // Reset player's position
    yumX = 300;
    yum.style.left = yumX + "px";

    // Spawn Bubble Tea at a random position
    bubbleX = Math.floor(Math.random() * (gameArea.clientWidth - bubbleTea.offsetWidth));
    bubbleY = 0;

    // Spawn Pineapple Cake randomly
    pineappleX = Math.floor(Math.random() * (gameArea.clientWidth - pineappleCake.offsetWidth));
    pineappleY = 0;

    // Spawn Beef Noodles randomly
    noodleX = Math.floor(Math.random() * (gameArea.clientWidth - beefNoodles.offsetWidth));
    noodleY = 0;

    // Spawn Bomb randomly
    bombX = Math.floor(Math.random() * (gameArea.clientWidth - bomb.offsetWidth));
    bombY = 0;

    // Apply the starting positions
    bubbleTea.style.left = bubbleX + "px";
    bubbleTea.style.top = bubbleY + "px";

    pineappleCake.style.left = pineappleX + "px";
    pineappleCake.style.top = "0px";

    beefNoodles.style.left = noodleX + "px";
    beefNoodles.style.top = "0px";

    bomb.style.left = bombX + "px";
    bomb.style.top = "0px";

    // Stop the previous game if it is still running
    clearInterval(gameTimer);

    // Run the main game loop about 33 times every second
    gameTimer = setInterval(gameLoop, 30);

    // Reset countdown timer
    timeLeft = 20;
    timerText.innerHTML = "Time: 20";

    // Stop the previous countdown
    clearInterval(countdown);

    // Update the timer every second
    countdown = setInterval(updateTimer, 1000);

    /*
       Two timed events are running:

       gameLoop()      -> every 30ms
       Moves all falling objects.

       updateTimer()   -> every 1000ms
       Counts down from 20 seconds.
    */
}

/* ===========================================================
   PLAYER ANIMATION

   Briefly change the player's facial expression
   after collecting an item.
=========================================================== */

function eatAnimation() {

    // Happy face after collecting food
    yum.innerHTML = "😄";

    // Return to the normal face after 0.3 seconds
    setTimeout(function () {

        yum.innerHTML = "😋";

    }, 300);

}

/* =========================
   MOVE FALLING OBJECT
========================= */

/* Move one food item down the screen.

   When the object reaches the bottom of the
   game area, move it back to the top and
   give it a new random horizontal position.
*/
function moveFood(food, foodX, foodY, speed) {

    // Move the object downward
    foodY = foodY + speed;

    // Update its vertical position on the webpage
    food.style.top = foodY + "px";

    // Check if the object has fallen out of the game area
    if (foodY > gameArea.clientHeight) {

        // Move it back to the top
        foodY = 0;

        // Give it a new random X position
        foodX = Math.floor(Math.random() * (gameArea.clientWidth - food.offsetWidth));

        // Update the object's horizontal position
        food.style.left = foodX + "px";
    }

    // Return the updated position back to the game loop
    return {
        x: foodX,
        y: foodY
    };
}

/* =========================
   COLLISION DETECTION
========================= */

/* Check if the player catches a food item.

   If the player touches the object:
   - Update the score
   - Play the eating animation
   - Return true so the object can respawn
*/
function checkCatch(food, points) {

    // Get the player's boundaries
    let yumLeft = yum.offsetLeft;
    let yumRight = yumLeft + yum.offsetWidth;

    let yumTop = yum.offsetTop;
    let yumBottom = yumTop + yum.offsetHeight;

    // Get the food's boundaries
    let foodLeft = food.offsetLeft;
    let foodRight = foodLeft + food.offsetWidth;

    let foodTop = food.offsetTop;
    let foodBottom = foodTop + food.offsetHeight;

    // Check whether the player overlaps with the object
    if (
        foodRight > yumLeft &&
        foodLeft < yumRight &&
        foodBottom > yumTop &&
        foodTop < yumBottom
    ) {

        // Add or subtract points
        gameScore += points;

        // Prevent negative scores
        if (gameScore < 0) {
            gameScore = 0;
        }

        // Display the updated score
        scoreText.innerHTML = "Score: " + gameScore;

        // Play the eating animation
        eatAnimation();

        // Tell the game loop that the object was collected
        return true;
    }

    // No collision happened
    return false;
}

/* =========================
   COUNTDOWN TIMER
========================= */

/* Reduce the remaining game time.

   When the timer reaches zero,
   stop the game and show the
   player's final score.
*/
function updateTimer() {

    // Reduce remaining time by one second
    timeLeft--;

    // Update the timer on screen
    timerText.innerHTML = "Time: " + timeLeft;

    // End the game when time runs out
    if (timeLeft <= 0) {

        clearInterval(gameTimer);
        clearInterval(countdown);

        alert("Game Over!\nYour score: " + gameScore);

    }

}

/* =========================
   MAIN GAME LOOP
========================= */

/* This function runs every 30 milliseconds.

   It is responsible for:
   - Moving every falling object
   - Checking for collisions
   - Respawning collected objects
*/
function gameLoop() {

    // Move Bubble Tea
    let bubble = moveFood(bubbleTea, bubbleX, bubbleY, bubbleSpeed);
    bubbleX = bubble.x;
    bubbleY = bubble.y;

    // Move Pineapple Cake
    let pineapple = moveFood(pineappleCake, pineappleX, pineappleY, pineappleSpeed);
    pineappleX = pineapple.x;
    pineappleY = pineapple.y;

    // Move Beef Noodles
    let noodle = moveFood(beefNoodles, noodleX, noodleY, noodleSpeed);
    noodleX = noodle.x;
    noodleY = noodle.y;

    // Move Bomb
    let bombPosition = moveFood(bomb, bombX, bombY, bombSpeed);
    bombX = bombPosition.x;
    bombY = bombPosition.y;

    // Check if Bubble Tea was collected
    if (checkCatch(bubbleTea, 1)) {

        // Respawn it at the top
        bubbleY = 0;
        bubbleX = Math.floor(Math.random() * (gameArea.clientWidth - bubbleTea.offsetWidth));

        bubbleTea.style.left = bubbleX + "px";
        bubbleTea.style.top = "0px";
    }

    // Check if Pineapple Cake was collected
    if (checkCatch(pineappleCake, 1)) {

        pineappleY = 0;
        pineappleX = Math.floor(Math.random() * (gameArea.clientWidth - pineappleCake.offsetWidth));

        pineappleCake.style.left = pineappleX + "px";
        pineappleCake.style.top = "0px";
    }

    // Check if Beef Noodles were collected
    if (checkCatch(beefNoodles, 1)) {

        noodleY = 0;
        noodleX = Math.floor(Math.random() * (gameArea.clientWidth - beefNoodles.offsetWidth));

        beefNoodles.style.left = noodleX + "px";
        beefNoodles.style.top = "0px";
    }

    // Check if Bomb was collected
    if (checkCatch(bomb, -1)) {

        bombY = 0;
        bombX = Math.floor(Math.random() * (gameArea.clientWidth - bomb.offsetWidth));

        bomb.style.left = bombX + "px";
        bomb.style.top = "0px";
    }
}

/* =========================
   KEYBOARD CONTROLS
========================= */

/* Listen for keyboard input so the player
   can move Yum using either the Arrow Keys
   or the A and D keys.
*/
document.addEventListener("keydown", function (evt) {

    // Move left
    if (evt.code == "ArrowLeft" || evt.code == "KeyA") {

        yumX = yumX - 40;
        yum.style.left = yumX + "px";

    }

    // Move right
    if (evt.code == "ArrowRight" || evt.code == "KeyD") {

        yumX = yumX + 40;
        yum.style.left = yumX + "px";

    }

    // Prevent Yum from moving outside the left edge
    if (yumX < 0) {

        yumX = 0;

    }

    // Prevent Yum from moving outside the right edge
    if (yumX > gameArea.clientWidth - yum.offsetWidth) {

        yumX = gameArea.clientWidth - yum.offsetWidth;

    }

    // Apply the corrected position
    yum.style.left = yumX + "px";

});

/* =========================
   PLAYER CLICK ANIMATION
========================= */

/* Clicking Yum will also play
   the eating animation.
*/
yum.addEventListener("click", function () {

    eatAnimation();

});

/* =========================
   MOBILE BUTTON CONTROLS
========================= */

/* Move Yum one step to the left.
   Used by the mobile left button.
*/
function moveLeft() {

    yumX -= 40;

    // Keep player inside the game area
    if (yumX < 0) {

        yumX = 0;

    }

    yum.style.left = yumX + "px";

}

/* Move Yum one step to the right.
   Used by the mobile right button.
*/
function moveRight() {

    yumX += 40;

    // Keep player inside the game area
    if (yumX > gameArea.clientWidth - yum.offsetWidth) {

        yumX = gameArea.clientWidth - yum.offsetWidth;

    }

    yum.style.left = yumX + "px";

}

/* =========================
   TOUCH CONTROLS
========================= */

/* Allow mobile players to drag
   Yum across the game area using
   their finger.
*/
gameArea.addEventListener("touchmove", function (event) {

    // Get the first finger touching the screen
    let touch = event.touches[0];

    // Get the game area's position
    let rect = gameArea.getBoundingClientRect();

    // Move Yum to match the finger position
    yumX = touch.clientX - rect.left - yum.offsetWidth / 2;

    // Keep Yum inside the left boundary
    if (yumX < 0) {

        yumX = 0;

    }

    // Keep Yum inside the right boundary
    if (yumX > gameArea.clientWidth - yum.offsetWidth) {

        yumX = gameArea.clientWidth - yum.offsetWidth;

    }

    // Update Yum's position
    yum.style.left = yumX + "px";

    // Prevent the webpage from scrolling
    // while dragging inside the game
    event.preventDefault();

});

/* =========================
   MOBILE BUTTON EVENTS
========================= */

/* Both click and touchstart are added
   so the controls work smoothly on
   desktop and mobile devices.
*/

leftBtn.addEventListener("click", moveLeft);
leftBtn.addEventListener("touchstart", moveLeft);

rightBtn.addEventListener("click", moveRight);
rightBtn.addEventListener("touchstart", moveRight);

/* =========================
   BACKGROUND MUSIC
========================= */

/* Play or pause the background music
   when the music button is clicked.
*/
musicBtn.addEventListener("click", function () {

    // Check whether the music is currently paused
    if (bgMusic.paused) {

        // Start playing the music
        bgMusic.play();

        // Update the button text
        musicBtn.innerHTML = "🔊 Music";

    }
    else {

        // Pause the music
        bgMusic.pause();

        // Update the button text
        musicBtn.innerHTML = "🔇 Music";

    }

});