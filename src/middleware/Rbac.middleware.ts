import { Request, Response, NextFunction } from "express";

export const authorize =
  (...allowedRoles: string[]) =>
  (req: any, res: Response, next: NextFunction) => {
    const role = req.user.role;

    if (!allowedRoles.includes(role)) {
      return res.status(403).json({
        message: "Forbidden. You cannot have access the view the data",
      });
    }
    next();
  };
