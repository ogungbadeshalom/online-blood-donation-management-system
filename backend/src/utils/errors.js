// errors.js — centralized error-detail policy.
// Server logs the real message; the API response only carries a safe,
// generic message. In NODE_ENV=development the detail is included so local
// debugging stays easy without ever leaking internals in production.

function safeErrorMessage(detail) {
  return process.env.NODE_ENV === 'development' ? detail : undefined;
}

module.exports = { safeErrorMessage };