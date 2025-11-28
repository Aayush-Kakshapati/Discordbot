// limit request for general users to 5 per minute

const userLimits = new Map();

const RATE_LIMIT = 5;
const WINDOW = 60 * 1000;

function isRateLimited(userId) {
  const now = Date.now();
  const record = userLimits.get(userId) || { count: 0, last: now };

  if (now - record.last > WINDOW) {
    // reset the window
    record.count = 0;
    record.last = now;
  }

  record.count++;
  userLimits.set(userId, record);

  return record.count > RATE_LIMIT;
}

module.exports = { isRateLimited };
