import express from "express";
import { authorize } from "../../middleware/Rbac.middleware";
import {
  createPlan,
  getPlans,
  getSinglePlan,
  updatePlan,
  deletePlan,
} from "./plans.controller";
import { authMiddleware } from "../../middleware/auth.middleware";
import { orgFilter } from "../../middleware/org.middleware";

const router = express.Router();

router
  .route("/")
  .get(authMiddleware, orgFilter, authorize("admin"), getPlans)
  .post(authMiddleware, orgFilter, authorize("admin"), createPlan);
router
  .route("/:id")
  .get(authMiddleware, orgFilter, authorize("admin"), getSinglePlan)
  .patch(authMiddleware, orgFilter, authorize("admin"), updatePlan)
  .delete(authMiddleware, orgFilter, authorize("admin"), deletePlan);

export default router;
