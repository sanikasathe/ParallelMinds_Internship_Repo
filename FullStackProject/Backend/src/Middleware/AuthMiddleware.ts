import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

interface IAuthRequest extends Request {
  user?: {
    userId: number;
    role: string;
  };
}

//authentication
const authenticateUser = (
  req: IAuthRequest,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    res.status(401).json({ message: "Token required" });
    return;
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    res.status(401).json({ message: "Token required" });
    return;
  }

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET!
    ) as { userId: number; role: string };

    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ message: "Invalid or expired token" });
  }
};

//authorize user
const authorizeUser = (role: string) => {
  return (
    req: IAuthRequest,
    res: Response,
    next: NextFunction
  ) => {
    if (!req.user) {
      res.status(401).json({
        message: "Authentication required"
      });
      return;
    }

    if (req.user.role !== role) {
      res.status(403).json({
        message: "Access denied"
      });
      return;
    }

    next();
  };
};

export { authenticateUser, authorizeUser };