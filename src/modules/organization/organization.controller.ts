import { Request, Response } from "express";
import {
  getOrganizationService,
  updateOrganizationService,
} from "./organization.service";

export const getOrganization = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const organization = await getOrganizationService(id as string);

    res.status(200).json({
      success: true,
      data: organization,
    });
  } catch (error: any) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateOrganization = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const organization = await updateOrganizationService(
      id as string,
      updateData,
    );

    res.status(200).json({
      success: true,
      data: organization,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
