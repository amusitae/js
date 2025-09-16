function playGame() {
  // Generate random number between 1 and 10
  const RandNumber = (Math.floor(Math.random() * 9))+1;
  //2
  //Math.random() generate a number between 0 and 1
  //0.5 0.85= 8.5

  while (true) {
    // Ask the user for a guess
    let UserGuess = prompt("Guess a number between 0 and 10:");

    // Convert input to number
    UserGuess = Number(UserGuess);

    if (UserGuess === RandNumber) {
      alert("Yeah, you guessed it!");
      break;
    } else if (UserGuess < RandNumber) {
      alert("Too low, try again.");
    } else if (UserGuess > RandNumber) {
      alert("Too high, try again.");
    }
  }
}

function again() {
  while (true) {
    playGame(); // play one round
    const again = prompt("Do you want to play again? (yes/no):").toLowerCase();
    if (again !== "yes") {
      alert("Thanks for playing! Goodbye 👋");
      break;
    }
  }
}

// Start the game
again();
