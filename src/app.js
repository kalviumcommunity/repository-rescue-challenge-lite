// Simple starter application.
// It runs, but it is not finished.

const APP_PORT = process.env.APP_PORT || 3000;

function main() {
  const message = "App is running successfully.";
  console.log(message);
  console.log("Listening on port " + APP_PORT);
}

main();
