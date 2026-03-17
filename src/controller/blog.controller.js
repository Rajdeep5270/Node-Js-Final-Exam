const BlogService = require("../services/blog.service");
const { MSG } = require("../utils/msg");
const { successResponse, errorResponse } = require("../utils/response");

const blogService = new BlogService();

// create blog
module.exports.createBlog = async (req, res) => {
  try {
    req.body.authorId = req.authorId;

    const blog = await blogService.create(req.body);

    if (!blog) {
      return res
        .status(400)
        .json(errorResponse(400, true, MSG.POST_CREATE_FAILED));
    }

    return res
      .status(201)
      .json(successResponse(201, false, MSG.POST_CREATE_SUCCESS, blog));
  } catch (err) {
    console.log("Error:", err);
    return res.status(500).json(errorResponse(500, true, MSG.SERVER_ERROR));
  }
};

// get all blogs
module.exports.getBlogs = async (req, res) => {
  try {
    const blogs = await blogService.list(req.authorId, req.query.category);

    return res
      .status(200)
      .json(successResponse(200, false, MSG.POST_FETCH_SUCCESS, blogs));
  } catch (err) {
    console.log(err);
    return res.status(500).json(errorResponse(500, true, MSG.SERVER_ERROR));
  }
};

// get single blog
module.exports.getBlogById = async (req, res) => {
  try {
    const blog = await blogService.getById(req.params.id, req.authorId);

    if (!blog) {
      return res.status(404).json(errorResponse(404, true, MSG.POST_NOT_FOUND));
    }

    return res
      .status(200)
      .json(successResponse(200, false, MSG.POST_FETCH_SUCCESS, blog));
  } catch (err) {
    console.log(err);
    return res.status(500).json(errorResponse(500, true, MSG.SERVER_ERROR));
  }
};

// update blog
module.exports.updateBlog = async (req, res) => {
  try {
    const blog = await blogService.getById(req.params.id, req.authorId);

    if (!blog) {
      return res.status(404).json(errorResponse(404, true, MSG.POST_NOT_FOUND));
    }

    const updatedBlog = await blogService.update(
      req.params.id,
      req.authorId,
      req.body,
    );

    if (!updatedBlog) {
      return res
        .status(400)
        .json(errorResponse(400, true, MSG.POST_UPDATE_FAILED));
    }

    return res
      .status(200)
      .json(successResponse(200, false, MSG.POST_UPDATE_SUCCESS, updatedBlog));
  } catch (err) {
    console.log(err);
    return res.status(500).json(errorResponse(500, true, MSG.SERVER_ERROR));
  }
};

// delete blog
module.exports.deleteBlog = async (req, res) => {
  try {
    const blog = await blogService.getById(req.params.id, req.authorId);

    if (!blog) {
      return res.status(404).json(errorResponse(404, true, MSG.POST_NOT_FOUND));
    }

    const deletedBlog = await blogService.softDelete(
      req.params.id,
      req.authorId,
    );

    if (!deletedBlog) {
      return res
        .status(400)
        .json(errorResponse(400, true, MSG.POST_DELETE_FAILED));
    }

    return res
      .status(200)
      .json(successResponse(200, false, MSG.POST_DELETE_SUCCESS));
  } catch (err) {
    console.log(err);
    return res.status(500).json(errorResponse(500, true, MSG.SERVER_ERROR));
  }
};
