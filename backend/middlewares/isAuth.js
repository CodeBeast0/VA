import jwt from "jsonwebtoken";

const isAuth = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    console.log("cookie:", req.cookies.token);

    if (!token) {
      return res.status(500).json({
        message: "is Auth error",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId; // Changed from req.user to req.userId
    next();
  } catch (err) {
    console.error("Auth error:", err);
    return res.status(500).json({
      message: "is Auth error",
    });
  }
};

export default isAuth;
