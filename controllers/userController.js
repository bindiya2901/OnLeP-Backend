const User = require("../models/User");

exports.getUserByEmail = async (req, res) => {
  const user = await User.findOne({ email: req.params.email });
  res.json(user);
};

exports.createUser = async (req, res) => {
  const user = await User.create(req.body);
  res.json(user);
};
