// Simple starter application.

const APP_PORT = process.env.APP_PORT || process.env.PORT || 8080;

function main() {
  const message = "application started successfully";
  console.log(message);
  console.log("listening on port " + APP_PORT);
}

main();
