const mongoose = require('mongoose');

const authorSchema = mongoose.Schema(
  {
    f_name: { type: String, required: true, trim: true },
    l_name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    password: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Author', authorSchema, 'Author');