import Member from "./member.model";
import { MemberDataProps } from "./member.types";

export const createMemberService = async (
  data: MemberDataProps,
  organizationId: string,
) => {
  const existingMember = await Member.findOne({ email: data.email, organizationId });
  if (existingMember) {
    throw new Error("Member with this email already exists");
  }

  const member = await Member.create({
    ...data,
    organizationId,
  });

  return member;
};

export const getMembersService = async (organizationId: string) => {
  const members = await Member.find({
    organizationId,
  })
    .populate("planId")
    .populate("assignedStaffId", "name email");

  return members;
};

export const getMemberByIdService = async (
  memberId: string,
  organizationId: string,
) => {
  const member = await Member.findOne({ _id: memberId, organizationId })
    .populate("planId")
    .populate("assignedStaffId", "name email");

  if (!member) {
    throw new Error("Member not found");
  }

  return member;
};

export const updateMemberService = async (
  memberId: string,
  organizationId: string,
  data: MemberDataProps,
) => {
  const member = await Member.findOneAndUpdate(
    { _id: memberId, organizationId },
    data,
    { new: true, runValidators: true },
  )
    .populate("planId")
    .populate("assignedStaffId", "name email");

  if (!member) {
    throw new Error("Member not found");
  }
  return member;
};
