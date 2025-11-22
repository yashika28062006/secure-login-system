const User = require("../models/User");

module.exports = async (req, res, next) => {
  const { email } = req.body;

  if (!email) return next();

  const user = await User.findOne({ email });
  req.userRecord = user;

  next();
};
