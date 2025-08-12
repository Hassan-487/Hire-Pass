// backend/utils/generateToken.js
import jwt from "jsonwebtoken";

const generateToken = (payload) => {
  if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET not set in .env");
  // sign payload, e.g. { id: user._id, role: user.role }
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "1h" });
};

export default generateToken;
