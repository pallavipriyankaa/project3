// Start a counter
let counter = 0;

// Start the loading messages every 1 second
const intervalId = setInterval(() => {
  console.log("Loading...");
  counter++;

  // Stop after 5 seconds
  if (counter === 5) {
    clearInterval(intervalId);
    console.log("Loaded successfully!");
  }
}, 1000);
