const moogose = require("mongoose");

const userSchema = new moogose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
  },
  //reset password
  resetPasswordToken: String,
  resetPasswordExpires: Date,

  
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = moogose.model("User", userSchema);
