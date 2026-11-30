
const User1 = require("../User1");

const getLoggedInUser = async (userId) => {
  return await User1.findById(userId).populate("role");
};

const getRoleName = (user) => {
  return user?.role?.roleName
    ?.toLowerCase()
    .replace(/[\s_-]/g, "");
};

const adminAuth = async (req, res, next) => {
  try {
    const user = await getLoggedInUser(req.userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const role = getRoleName(user);

    if (!["admin", "superadmin"].includes(role)) {
      return res.status(403).json({
        success: false,
        message: "Only Admin or Superadmin can perform this action",
      });
    }

    req.user = user;
    req.userRole = role;

    next();
  } catch (error) {
    console.error("Admin authorization error:", error);

    return res.status(500).json({
      success: false,
      message: "Authorization failed",
    });
  }
};

module.exports = adminAuth;
