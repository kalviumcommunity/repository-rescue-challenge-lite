require('dotenv').config();

const APP_PORT = process.env.APP_PORT || 3000; 

function main() {
  console.log("app is running on http://localhost:"+ APP_PORT);
}

main();
