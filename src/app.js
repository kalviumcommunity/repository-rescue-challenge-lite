// Simple starter application.
// It runs, but it is not finished.

// TODO: replace placeholder implementation


require('dotenv').config();

const APP_PORT = process.env.APP_PORT || 8080;
const API_URL = process.env.API_URL || "http://localhost:8080";

function main() {
    const message = `App is running at ${API_URL}`;
    console.log(message);
    console.log("Listening on port " + APP_PORT);
}

main();