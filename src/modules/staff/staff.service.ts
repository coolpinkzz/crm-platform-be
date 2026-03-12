import { hashPassword } from "../../utils/hash";
import Staff from "./staff.model";
import { StaffDataProps } from "./staff.types";

export const createStaffService = async (
  data: StaffDataProps,
  organizationId: string,
) => {
  const hashedPassword = await hashPassword(data.password);

  const staff = await Staff.create({
    ...data,
    password: hashedPassword,
    organizationId,
  });

  return staff;
};

export const getStaffService = async (organizationId: string) => {
  const staffList = await Staff.find({
    organizationId,
  }).select("-password");

  return staffList;
};

export const getSingleStaff = async (
  StaffId: string,
  organizationId: string,
) => {
  const staff = await Staff.findOne({
    _id: StaffId,
    organizationId,
  }).select("-password");

  return staff;
};

export const updateStaffService = async (
  staffId: string,
  organizationId: string,
  data: StaffDataProps,
) => {
  if (data.password) {
    data.password = await hashPassword(data.password);
  }

  const staff = await Staff.findOneAndUpdate(
    {
      _id: staffId,
      organizationId,
    },
    data,
    {
      new: true,
      runValidators: true,
    },
  ).select("-password");

  if(!staff){
    throw new Error("Staff not found");
  }

  return staff;
};
