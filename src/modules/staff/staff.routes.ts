import express from "express";
import { authorize } from "../../middleware/Rbac.middleware";
import {
  createStaff,
  getSingleStaff,
  getStaff,
  updateStaff,
} from "./staff.controller";
import { authMiddleware } from "../../middleware/auth.middleware";
import { orgFilter } from "../../middleware/org.middleware";
import { StaffRole } from "./staff.model";

const router = express.Router();

router
  .route("/")
  .get(authMiddleware, orgFilter, authorize(StaffRole.ADMIN), getStaff)
  .post(authMiddleware, orgFilter, authorize(StaffRole.ADMIN), createStaff);
router
  .route("/:id")
  .get(authMiddleware, orgFilter, authorize(StaffRole.ADMIN), getSingleStaff)
  .patch(authMiddleware, orgFilter, authorize(StaffRole.ADMIN), updateStaff);

export default router;
