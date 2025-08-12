// backend/controllers/authController.js
import User from "../models/user.js";
import generateToken from "../utils/generateToken.js";


export const signup = async (req, res, next) => {
  try {
    const { name, email, password, country, phoneNumber, dateOfBirth, role } = req.body;

    
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email and password are required" });
    }

    // Prevent creating admin via API unless you explicitly allow (optional)
    // You may decide to allow a creation only if no admin exists or via protected endpoint.
    if (role === "admin") {
      const adminCount = await User.countDocuments({ role: "admin" });
      if (adminCount >= 1) {
        return res.status(403).json({ message: "Cannot create another admin" });
      }
    }

    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const user = await User.create({
      name,
      email,
      password, // will be hashed by pre-save hook
      country,
      phoneNumber,
      dateOfBirth,
      role: role || "user",
    });

    const token = generateToken({ id: user._id, role: user.role });

    res.status(201).json({ token, user });
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/auth/login
 * Body: { email, password }
 */
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: "Email and password required" });

    // include password because schema has select:false
    const user = await User.findOne({ email }).select("+password");
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const isMatch = await user.matchPassword(password);
    if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

    const token = generateToken({ id: user._id, role: user.role });

    // hide password in response
    user.password = undefined;

    res.json({ token, user });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/auth/profile
 * Protected: returns current user
 */
export const getHome = async (req, res, next) => {
  try {
    // authMiddleware attached user id to req.userId
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ user });
  } catch (err) {
    next(err);
  }
};
