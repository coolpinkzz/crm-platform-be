import { Request, Response } from "express";
import organization from "../organization/organization.model";
import { comparePassword, hashPassword } from "../../utils/hash";
import Staff from "../staff/staff.model";
import { generateToken } from "../../utils/jwt";

export const register = async (req: Request, res: Response) => {
  const { orgName, email, password, ownerName } = req.body;

  const org = await organization.create({
    name: orgName,
    email,
    ownerName,
  });

  const hashed = await hashPassword(password);

  const admin = await Staff.create({
    name: ownerName,
    email,
    password: hashed,
    role: "admin",
    organizationId: org._id,
  });

  const token = generateToken({
    userId: admin._id,
    organizationId: org._id,
    role: "admin",
  });

  res.json({ token, user: admin });
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const user = await Staff.findOne({ email });

  if (!user) {
    return res.status(400).json({ message: "Invalid Credentials" });
  }

  const validateUser = await comparePassword(password, user.password);

  if (!validateUser) {
    return res.status(400).json({ message: "Invalid Credentials" });
  }

  const token = generateToken({
    userId: user._id,
    organizationId: user.organizationId,
    role: user.role,
  });

  res.json({ token, user });
};

export const getMe = async (req: Request, res: Response) => {
  const { email } = req.body;
  const user = await Staff.findOne({ email });

  if (!user) {
    return res.status(400).json({ message: "Invalid Credentials" });
  }

  res.json({ user });
};
