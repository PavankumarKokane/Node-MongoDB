import mongoose from "mongoose";
import dotenv from "dotenv";
import { User } from "../model/User.model";
dotenv.config();

const MONODB_URL: string = process.env.MONODB_URL!;
const user_email: string = process.env.USER_EMAIL!;
const user_password: string = process.env.USER_PASSWORD!;

export const dbConnect = async () => {
  const conn = await mongoose.connect(MONODB_URL);
  conn ? console.log("MongoDB Connected") : console.error("Connection Faild");
  if (user_email && user_password) {
    const existingUser = await User.findOne({ email: user_email });
    if (!existingUser) {
      await User.create({ email: user_email, password: user_password });
      console.log("Default user created.");
    } else {
      console.log("User already exists.");
    }
  }
};
