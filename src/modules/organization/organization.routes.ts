import express from "express";
import { authMiddleware } from "../../middleware/auth.middleware";
import { orgFilter } from "../../middleware/org.middleware";
import { getOrganization, updateOrganization } from "./organization.controller";
import { authorize } from "../../middleware/Rbac.middleware";

const router = express.Router();

router
  .get("/", authMiddleware, orgFilter, getOrganization)
  .patch("/", authMiddleware, authorize("admin"), updateOrganization);

export default router;
