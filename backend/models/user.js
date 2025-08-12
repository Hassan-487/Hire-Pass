import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: 2,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        "Please enter a valid email",
      ],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 6,
      select: false,
    },
    country: {
      type: String,
      default: "Not specified",
    },
    phoneNumber: {
      type: String,
      match: [/^\+?\d{10,15}$/, "Please enter a valid phone number"],
    },
    dateOfBirth: {
      type: Date,
    },
    role: {
      type: String,
      enum: ["admin", "user"],
      default: "user",
    },
  },
  { timestamps: true }
);

// 🔹 Pre-save hook for password hashing & admin limit
userSchema.pre("save", async function (next) {
  // Ensure only one admin exists
  if (this.role === "admin") {
    const adminCount = await mongoose.model("User").countDocuments({ role: "admin" });
    if (adminCount >= 1 && this.isNew) {
      throw new Error("Admin account already exists. Cannot create another one.");
    }
  }

  // Hash password
  if (this.isModified("password")) {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
  }

  next();
});


userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model("User", userSchema);
export default User;
