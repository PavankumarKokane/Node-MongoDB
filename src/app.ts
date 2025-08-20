import express, { Request, Response } from "express";
import { dbConnect } from "./config/dbConnect";
import { verifyUser } from "./middleware/verifyUser";
import jwt from "jsonwebtoken";
import { User } from "./model/User.model";
import dotenv from "dotenv";
import { EmployeeRouter } from "./routes/Employee.routes";
dotenv.config();

export const app = express();

dbConnect();
app.use(express.json());
app.use(verifyUser);

app.post("/token", async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email && !password) {
    return res.status(400).json({ message: "Provide the email & password" });
  }

  const userDB = await User.findOne({ email, password });

  const privateKey: string = process.env.PRIVATE_KEY!;
  if (userDB) {
    const token = jwt.sign({ email, password }, privateKey, {
      expiresIn: "5m",
    });
    res.json({ expiresIn: "5m", token });
  } else {
    return res
      .status(400)
      .json({ message: "Provide the correct email & password" });
  }
});

app.use('/employee',EmployeeRouter);