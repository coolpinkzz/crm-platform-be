import express from "express";
import { login, register } from "./auth.controller";
const router = express.Router();

router.post("/signup", register).post("/login", login);

export default router;
