import express from "express";
import { login, register } from "./auth.controller";
const router = express.Router();

router.get("/signup", register).get("/login", login);

export default router;
