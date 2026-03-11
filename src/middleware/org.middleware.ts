// this middleWare will run after the next function of auth middleware to filtered out user to there particular organizations

import { NextFunction } from "express";

export const orgFilter = (req: any, res: any, next: NextFunction) => {
  if (!req.user?.organizationId) {
    return res.status(403).json({ message: "Organization missing" });
  }

  req.organizationId = req.user.organizationId;

  next();
};
