// Simple starter application.
// It runs, but it is not finished.

const { calc, processNumber, fetchData } = require("./ai-generated");

const APP_PORT = process.env.APP_PORT || 8080;

function main() {
  console.log("Application started successfully.");
  console.log("Listening on port " + APP_PORT);

  const calcResult = calc(10, 20);
  console.log("Calculation result (10 + 20): " + calcResult);

  const processed = processNumber(5);
  console.log("Processed value (5 * 2): " + processed);

  const data = fetchData();
  console.log("Fetch data response: " + JSON.stringify(data));
}

main();  

   