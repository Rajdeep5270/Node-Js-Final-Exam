const AuthorAuthService = require("../../services/user/author.service");
const { MSG } = require("../../utils/msg");
const { errorResponse, successResponse } = require("../../utils/response");

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const authorAuthService = new AuthorAuthService();

module.exports.register = async (req, res) => {
  try {
    const author = await authorAuthService.fetchSingle({
      email: req.body.email,
    });

    if (author) {
      return res
        .status(400)
        .json(errorResponse(400, true, MSG.AUTHOR_ALREADY_EXISTS));
    }

    req.bodu.password = await bcrypt.hash(password, 11);

    const newAuthor = await authorAuthService.register(req.body);

    if (!newAuthor) {
      return res
        .status(400)
        .json(errorResponse(400, true, MSG.AUTHOR_REGISTER_FAILED));
    }

    return res.status(201).json(
      successResponse(201, false, MSG.AUTHOR_REGISTER_SUCCESS, {
        author: newAuthor,
      }),
    );
  } catch (err) {
    console.log(err);
    return res.status(500).json(errorResponse(500, true, MSG.SERVER_ERROR));
  }
};

module.exports.login = async (req, res) => {
  try {
    const author = await authorAuthService.fetchSingle({
      email: req.body.email,
    });

    if (!author) {
      return res
        .status(401)
        .json(errorResponse(401, true, MSG.INVALID_CREDENTIALS));
    }

    const isMatch = await bcrypt.compare(password, author.password);

    if (!isMatch) {
      return res
        .status(401)
        .json(errorResponse(401, true, MSG.INVALID_CREDENTIALS));
    }

    const payload = {
      id: author._id,
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET_KEY, {
      expiresIn: "1d",
    });

    return res.status(200).json(
      successResponse(200, false, MSG.AUTHOR_LOGIN_SUCCESS, {
        token,
        author,
      }),
    );
  } catch (err) {
    console.log(err);
    return res.status(500).json(errorResponse(500, true, MSG.SERVER_ERROR));
  }
};
