const crypto = require('crypto');

// Example: CMP-2026-9F3A1C
function generateComplaintId() {
  const code = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `CMP-${new Date().getFullYear()}-${code}`;
}

module.exports = generateComplaintId;
