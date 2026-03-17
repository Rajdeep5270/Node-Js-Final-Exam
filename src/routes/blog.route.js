const express = require("express");
const {
  createBlog,
  getBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
} = require("../controller/blog.controller");

const blogRoute = express.Router();

blogRoute.post("/", createBlog);
blogRoute.get("/", getBlogs);
blogRoute.get("/:id", getBlogById);
blogRoute.put("/:id", updateBlog);
blogRoute.delete("/:id", deleteBlog);

module.exports = blogRoute;
