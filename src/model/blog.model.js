const mongoose = require("mongoose");

const blogSchema = mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    content: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    authorId: { type: mongoose.Types.ObjectId, ref: "Author", required: true },
    isPublished: {
      type: Boolean,
      default: true,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: { createdAt: "createAt", updatedAt: "updateAt" },
  }
);

module.exports = mongoose.model("Blog", blogSchema, "Blog");
