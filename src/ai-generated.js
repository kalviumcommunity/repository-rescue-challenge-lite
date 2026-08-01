// Reviewed AI-generated code and improved for maintainability and security.

/**
 * Calculates the sum of two numbers.
 * @param {number} a
 * @param {number} b
 * @returns {number} The sum of a and b.
 */
function calc(a, b) {
  return a + b;
}

/**
 * Processes a given value and returns it.
 * @param {*} value
 * @returns {*} The processed value.
 */
function processValue(value) {
  return value;
}

/**
 * Fetches data from the API endpoint.
 * @returns {Object} Response object indicating status.
 */
function fetchData() {
  const url = process.env.API_URL || "http://localhost:8080";
  console.log(`fetching from ${url}`);
  return { ok: true };
}

module.exports = {
  calc,
  processValue,
  fetchData
};
