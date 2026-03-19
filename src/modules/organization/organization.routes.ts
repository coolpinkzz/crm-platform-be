import express from "express";
import { authMiddleware } from "../../middleware/auth.middleware";
import { orgFilter } from "../../middleware/org.middleware";
import { getOrganization, updateOrganization } from "./organization.controller";
import { authorize } from "../../middleware/Rbac.middleware";
import { StaffRole } from "../staff/staff.model";

const router = express.Router();

router
  .route("/")
  .get(authMiddleware,authorize(StaffRole.ADMIN), orgFilter, getOrganization);
router
  .route("/:id")
  .patch(authMiddleware, authorize("admin"), updateOrganization);

export default router;
