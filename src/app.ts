import express from "express";
import helmet from "helmet";
import cors from "cors";
import authRoutes from "./modules/auth/auth.routes";
import orgRoutes from "./modules/organization/organization.routes";
import staffRoutes from "./modules/staff/staff.routes";
import memberRoutes from "./modules/members/member.routes";
import planRoutes from "./modules/plans/plans.routes";

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());

app.get("/",(req,res)=>{
    res.send("Hello from home page!")
})

app.use("/auth", authRoutes);
app.use("/org", orgRoutes);
app.use("/staff", staffRoutes);
app.use("/members", memberRoutes);
app.use("/plans", planRoutes);

export default app;

