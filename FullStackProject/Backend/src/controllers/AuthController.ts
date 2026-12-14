
import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import { createUser, getUserByEmail } from "../models/UserModel.js";
import jwt from "jsonwebtoken";

//signup
const signupUser = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400).json({
      statusCode: 400,
      message: "Fields required",
    });
    return;
  }

  try {
    const existingUser = await getUserByEmail(email);

    if (existingUser) {
      res.status(409).json({
        statusCode: 409,
        message: "Email already exists",
      });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await createUser(email, hashedPassword);

    res.status(200).json({
      statusCode: 200,
      message: "Signup successful",
      user: {
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      statusCode: 500,
      message: "Signup failed",
    });
  }
};

//login
const loginUser = async (req: Request, res: Response) => {
  const { email, password } = req.body;

   if (!email || !password) {
    res.status(400).json({  statusCode: 400,message: "Email and password required" });
    return;
  }
  try {
    const user = await getUserByEmail(email);

    if (!user) {
      res.status(401).json({  statusCode: 401,message: "Invalid credentials" });
      return;
    }

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      res.status(401).json({  statusCode: 401,message: "Invalid credentials" });
      return;
    }

    //jwt token
    const token = jwt.sign(
      { userId: user.user_id, role: user.role },
      process.env.JWT_SECRET!,
      {expiresIn:86400}
    );
  res.status(200).json({
  statusCode: 200,
  token,
  tokenType: "Bearer",
  expiresIn: 86400,
  user:{
    email:user.email,
    role:user.role
  }
});
    
  }  catch (error) {
  console.log(error);
  res.status(500).json({  statusCode: 500,message: "Login failed" });
}
};
export { signupUser, loginUser };