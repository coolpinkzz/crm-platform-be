import express from "express";
import {
  createMember,
  getMembers,
  getMemberById,
  updateMember,
} from "./member.controller";
import { authMiddleware } from "../../middleware/auth.middleware";
import { orgFilter } from "../../middleware/org.middleware";
import { authorize } from "../../middleware/Rbac.middleware";
import { StaffRole } from "../staff/staff.model";

const router = express.Router();

router
  .route("/")
  .post(
    authMiddleware,
    orgFilter,
    authorize(StaffRole.ADMIN, StaffRole.RECEPTIONIST),
    createMember,
  );
router
  .route("/organization/:organizationId")
  .get(
    authMiddleware,
    orgFilter,
    authorize(StaffRole.ADMIN, StaffRole.RECEPTIONIST),
    getMembers,
  );
router
  .route("/:id/organization/:organizationId")
  .get(
    authMiddleware,
    orgFilter,
    authorize(StaffRole.ADMIN, StaffRole.RECEPTIONIST),
    getMemberById,
  )
  .put(
    authMiddleware,
    orgFilter,
    authorize(StaffRole.ADMIN, StaffRole.RECEPTIONIST),
    updateMember,
  );

export default router;
