const Blog = require("../model/blog.model");

module.exports = class BlogService {
  // create blog
  async create(data) {
    return await Blog.create(data);
  }

  // get all blogs
  async list(authorId, category) {
    const filter = {
      authorId,
      isDeleted: false,
    };

    if (category) {
      filter.category = category;
    }

    return await Blog.find(filter).sort({ createdAt: -1 });
  }

  // get single blog
  async getById(blogId, authorId) {
    return await Blog.findOne({
      _id: blogId,
      authorId,
      isDeleted: false,
    });
  }

  // update blog
  async update(blogId, authorId, data) {
    return await Blog.findOneAndUpdate(
      { _id: blogId, authorId, isDeleted: false },
      data,
      { new: true, runValidators: true },
    );
  }

  // delete blog (soft delete)
  async softDelete(blogId, authorId) {
    return await Blog.findOneAndUpdate(
      { _id: blogId, authorId, isDeleted: false },
      { isDeleted: true },
      { new: true },
    );
  }
};
