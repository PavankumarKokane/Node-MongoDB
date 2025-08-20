import jwt from "jsonwebtoken";
import { Request, Response, NextFunction } from "express";
import dotenv from "dotenv";
dotenv.config();

export const verifyUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (req.path === "/token") {
    next();
  } else {
    if (!token) {
      return res.status(401).json({ message: "Token not provided" });
    }

    const privateKey: string = process.env.PRIVATE_KEY!;
    jwt.verify(token, privateKey, (err, decoded) => {
      if (err) {
        return res.status(403).json({ message: "Token is invalid",error:err.name });
      }
      next();
    });
  }
};
