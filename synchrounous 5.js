const readline = require("readline");

// Create interface to read user input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Prompt user for countdown seconds
rl.question("Enter number of seconds for countdown: ", (input) => {
  let seconds = parseInt(input);

  if (isNaN(seconds) || seconds <= 0) {
    console.log("Please enter a valid positive number!");
    rl.close();
    return;
  }

  console.log(`Countdown starting from ${seconds} seconds...`);

  // Start countdown with setInterval
  const intervalId = setInterval(() => {
    console.log(`Time remaining: ${seconds} sec`);
    seconds--;

    if (seconds < 0) {
      clearInterval(intervalId);
      console.log("Countdown Complete!");
      rl.close();
    }
  }, 1000);

  // Check for user input to stop countdown (delayed using setTimeout)
  setTimeout(() => {
    rl.on("line", (key) => {
      if (key.trim().toLowerCase() === "s") {
        clearInterval(intervalId);
        console.log("Countdown Stopped by User!");
        rl.close();
      }
    });
    console.log('Press "s" and Enter to stop the countdown anytime.');
  }, 0);
});
