module.exports = function (timeWindow = 2 * 60 * 1000, maxAttempts = 5) {
    return async (req, res, next) => {
      const user = req.userRecord;
  
      // If no user loaded yet, skip brute-force checks
      next();
    };
  };
  