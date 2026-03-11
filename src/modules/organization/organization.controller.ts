import { Request, Response } from "express";
import Staff from "../staff/staff.model";

export const getOrganization = async (req: Request, res: Response) => {
  const { email } = req.body;
  const user = await Staff.findOne({ email });
  if (!user) {
    return res.json(400).json({ message: "User not Found" });
  }

  const organization = user.organizationId;

  return res.status(200).json({ message: organization });
};
