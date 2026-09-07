// Simple starter application.
// It runs, but it is not finished.

// TODO: replace placeholder implementation

require('dotenv').config();   
const DEFAULT_PORT = 8080;                    
const DEFAULT_API_URL = 'http://localhost:8080';
const APP_PORT = process.env.APP_PORT
               ? parseInt(process.env.APP_PORT, 10)
               : DEFAULT_PORT;
const API_URL = process.env.API_URL || DEFAULT_API_URL;

 

function main() {
  console.log(`  Application starting…`);
  console.log(`   Listening on port ${APP_PORT}`);
  console.log(`   API endpoint: ${API_URL}`);
  
}

main();
