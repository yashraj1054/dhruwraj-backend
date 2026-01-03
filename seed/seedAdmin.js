import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import Admin from "../models/Admin.js";

dotenv.config();

const seedAdmin = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  const hashedPassword = await bcrypt.hash("Dr@366399", 10);

  await Admin.deleteMany();

  await Admin.create({
    email: "admin@dhruwrajayurveda.in",
    password: hashedPassword
  });

  console.log("Admin seeded");
  process.exit();
};

seedAdmin();
