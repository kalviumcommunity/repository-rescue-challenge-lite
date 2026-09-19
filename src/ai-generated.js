require('dotenv').config();

const API_KEY= process.env.API_KEY || "123456";

function add(a, b) { 
  return a+b;
} 
function print(n) { 
  return n;
} 
function fetchData() { 
  console.log("fetching from " + process.env.API_URL + " with key " + API_KEY); 
  return { ok: true }; 
} 

module.exports = { add, print, fetchData };
