import { Response } from "express";
import {
  createStaffService,
  getStaffService,
  getSingleStaffService,
  updateStaffService,
} from "./staff.service";
import { IGetUserAuthInfoRequest } from "../../globalTypes";

export const createStaff = async (
  req: IGetUserAuthInfoRequest,
  res: Response,
) => {
  try {
    const organizationId = req.user!.organizationId;

    const staff = await createStaffService(req.body, organizationId);

    res.status(201).json({
      success: true,
      data: staff,
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getStaff = async (req: IGetUserAuthInfoRequest, res: Response) => {
  try {
    const organizationId = req.user!.organizationId;
    const staffList = await getStaffService(organizationId);

    res.status(200).json({
      success: true,
      data: staffList,
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getSingleStaff = async (
  req: IGetUserAuthInfoRequest,
  res: Response,
) => {
  try {
    const { id } = req.params;
    const organizationId = req.user!.organizationId;

    const staff = await getSingleStaffService(id as string, organizationId);

    res.status(200).json({
      success: true,
      data: staff,
    });
  } catch (error: any) {
    res.status(404).json({
      message: error.message,
    });
  }
};

export const updateStaff = async (
  req: IGetUserAuthInfoRequest,
  res: Response,
) => {
  try {
    const { id } = req.params;
    const organizationId = req.user!.organizationId;

    const staff = await updateStaffService(
      id as string,
      organizationId,
      req.body,
    );

    res.status(200).json({
      success: true,
      data: staff,
    });
  } catch (error: any) {
    res.status(404).json({
      message: error.message,
    });
  }
};
