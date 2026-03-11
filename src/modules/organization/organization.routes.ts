import express from "express";
import { authMiddleware } from "../../middleware/auth.middleware";
import { orgFilter } from "../../middleware/org.middleware";
import { getOrganization } from "./organization.controller";

const router = express.Router();

router.get("/", authMiddleware, orgFilter, getOrganization);

export default router;
