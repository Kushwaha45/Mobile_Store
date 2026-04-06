export const authMiddleware = (req, res, next) => {
  try {
    const user = req.body.userId || req.query.userId || req.headers["x-user-id"];

    if (!user) {
      return res.status(401).json({ message: "Authentication required" });
    }

    req.userId = user;
    next();
  } catch (err) {
    res.status(401).json({ message: "Authentication failed" });
  }
};
