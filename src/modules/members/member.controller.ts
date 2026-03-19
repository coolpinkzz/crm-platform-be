import { Response } from "express";
import {
  createMemberService,
  getMembersService,
  getMemberByIdService,
  updateMemberService,
} from "./member.service";
import { IGetUserAuthInfoRequest } from "../../globalTypes";

export const createMember = async (
  req: IGetUserAuthInfoRequest,
  res: Response,
) => {
  try {
    const organizationId = req.user!.organizationId;
    const member = await createMemberService(req.body, organizationId);

    res.status(201).json({
      success: true,
      data: member,
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getMembers = async (
  req: IGetUserAuthInfoRequest,
  res: Response,
) => {
  try {
    const organizationId = req.user!.organizationId;
    const members = await getMembersService(organizationId);

    res.status(200).json({
      success: true,
      data: members,
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getMemberById = async (
  req: IGetUserAuthInfoRequest,
  res: Response,
) => {
  try {
    const { id } = req.params;
    const organizationId = req.user!.organizationId;
    const member = await getMemberByIdService(id as string, organizationId);

    res.status(200).json({
      success: true,
      data: member,
    });
  } catch (error: any) {
    res.status(404).json({
      message: error.message,
    });
  }
};

export const updateMember = async (
  req: IGetUserAuthInfoRequest,
  res: Response,
) => {
  try {
    const { id } = req.params;
    const organizationId = req.user!.organizationId;
    const member = await updateMemberService(id as string, organizationId, req.body);

    res.status(200).json({
      success: true,
      data: member,
    });
  } catch (error: any) {
    res.status(404).json({
      message: error.message,
    });
  }
};
