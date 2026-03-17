const Blog = require("../model/blog.model");

module.exports = class BlogService {
  // create blog
  async create(data) {
    try {
      return await Blog.create(data);
    } catch (err) {
      console.log("Error : ", err);
    }
  }

  // get all blogs
  async list(authorId, category) {
    try {
      const filter = {
        authorId,
        isDeleted: false,
      };

      if (category) {
        filter.category = category;
      }

      return await Blog.find(filter).sort({ createdAt: -1 });
    } catch (err) {
      console.log("Error : ", err);
    }
  }

  // get single blog
  async getById(blogId, authorId) {
    try {
      return await Blog.findOne({
        _id: blogId,
        authorId,
        isDeleted: false,
      });
    } catch (err) {
      console.log("Error : ", err);
    }
  }

  // update blog
  async update(blogId, authorId, data) {
    try {
      return await Blog.findOneAndUpdate(
        { _id: blogId, authorId, isDeleted: false },
        data,
        { new: true, runValidators: true },
      );
    } catch (err) {
      console.log("Error : ", err);
    }
  }

  // delete blog (soft delete)
  async softDelete(blogId, authorId) {
    try {
      return await Blog.findOneAndUpdate(
        { _id: blogId, authorId, isDeleted: false },
        { isDeleted: true },
        { new: true },
      );
    } catch (err) {
      console.log("Error : ", err);
    }
  }
};
