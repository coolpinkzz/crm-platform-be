import Plan from "./plans.model";
import { PlanDataProps } from "./plans.types";

export const createPlanService = async (
  data: PlanDataProps,
  organizationId: string,
) => {
  const plan = await Plan.create({
    ...data,
    organizationId,
  });

  return plan;
};

export const getPlansService = async (organizationId: string) => {
  const plans = await Plan.find({
    organizationId,
  });

  return plans;
};

export const getSinglePlanService = async (
  planId: string,
  organizationId: string,
) => {
  const plan = await Plan.findOne({
    _id: planId,
    organizationId,
  });

  return plan;
};

export const updatePlanService = async (
  planId: string,
  organizationId: string,
  data: PlanDataProps,
) => {
  const plan = await Plan.findOneAndUpdate(
    {
      _id: planId,
      organizationId,
    },
    data,
    {
      new: true,
      runValidators: true,
    },
  );

  if (!plan) {
    throw new Error("Plan not found");
  }

  return plan;
};

export const deletePlanService = async (
  planId: string,
  organizationId: string,
) => {
  const plan = await Plan.findOneAndDelete({
    _id: planId,
    organizationId,
  });

  if (!plan) {
    throw new Error("Plan not found");
  }

  return plan;
};
