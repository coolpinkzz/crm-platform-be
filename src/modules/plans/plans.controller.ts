import { Response } from "express";
import {
  createPlanService,
  getPlansService,
  getSinglePlanService,
  updatePlanService,
  deletePlanService,
} from "./plans.service";
import { IGetUserAuthInfoRequest } from "../../globalTypes";

export const createPlan = async (
  req: IGetUserAuthInfoRequest,
  res: Response,
) => {
  try {
    const organizationId = req.user!.organizationId;
    const plan = await createPlanService(req.body, organizationId);

    res.status(201).json({
      success: true,
      data: plan,
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getPlans = async (
  req: IGetUserAuthInfoRequest,
  res: Response,
) => {
  try {
    const organizationId = req.user!.organizationId;
    const plans = await getPlansService(organizationId);

    res.status(200).json({
      success: true,
      data: plans,
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getSinglePlan = async (
  req: IGetUserAuthInfoRequest,
  res: Response,
) => {
  try {
    const { id } = req.params;
    const organizationId = req.user!.organizationId;
    const plan = await getSinglePlanService(id as string, organizationId);

    res.status(200).json({
      success: true,
      data: plan,
    });
  } catch (error: any) {
    res.status(404).json({
      message: error.message,
    });
  }
};

export const updatePlan = async (
  req: IGetUserAuthInfoRequest,
  res: Response,
) => {
  try {
    const { id } = req.params;
    const organizationId = req.user!.organizationId;
    const plan = await updatePlanService(id as string, organizationId, req.body);

    res.status(200).json({
      success: true,
      data: plan,
    });
  } catch (error: any) {
    res.status(404).json({
      message: error.message,
    });
  }
};

export const deletePlan = async (
  req: IGetUserAuthInfoRequest,
  res: Response,
) => {
  try {
    const { id } = req.params;
    const organizationId = req.user!.organizationId;
    await deletePlanService(id as string, organizationId);

    res.status(200).json({
      success: true,
      message: "Plan deleted",
    });
  } catch (error: any) {
    res.status(404).json({
      message: error.message,
    });
  }
};
