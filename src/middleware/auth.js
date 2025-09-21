import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
const ACCESS_SECRET = process.env.ACCESS_SECRET;
export const isAuth = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  if (!authHeader) return res.status(401).json({ message: "Unauthorized" });
  const token = authHeader.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Unauthorized" });
  try {
    const payload = jwt.verify(token, ACCESS_SECRET);
    req.userId = payload.userId;
    next();
  } catch (err) {
    res.status(401).json({message:"something went wrong", error:err.message});
  }
};
