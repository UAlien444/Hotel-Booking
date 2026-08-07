import User from "../models/UserModel.js";

const protector = async (req, res, next) => {
  const { userId } = req.auth;
  if (!userId) {
    return res
      .status(403)
      .json({ success: false, message: "You Are Not authenticated . . ." });
  }
  const user = await User.findById(userId);

  req.user = user;
  next();
};

export default protector;

export const allowedTo =
  (...roles) =>
  (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: "You Are Not Authorized To Perform This Action . . . ",
        success: false,
      });
    }

    next();
  };
