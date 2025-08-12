// backend/routes/authRoutes.js
import express from "express";
import { signup, login, getHome } from "../controllers/authcontroller.js";
import { protect } from "../middleware/authmiddleware.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/", protect, getHome);

export default router;
