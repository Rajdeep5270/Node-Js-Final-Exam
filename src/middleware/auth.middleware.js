const jwt = require("jsonwebtoken");
const { errorResponse } = require("../utils/response");
const { MSG } = require('../utils/msg');

module.exports.authMiddleware = async (req, res, next) => {
  let token = req.headers.authorization;

  if (!token) {
    return res.status(401).json(errorResponse(401, true, MSG.TOKEN_REQUIRED));
  }

  if (token.startsWith('Bearer ')) {
    token = token.slice(7);
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    req.authorId = decoded.id;
    next();
  } catch (err) {
    return res.status(401).json(errorResponse(401, true, MSG.INVALID_TOKEN));
  }
};
