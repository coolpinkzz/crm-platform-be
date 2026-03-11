import express from "express";
import dotenv from "dotenv";
import helmet from "helmet";
import cors from "cors";
import authRoutes from "./modules/auth/auth.routes";
import orgRoutes from './modules/organization/organization.routes';
import staffRoutes from './modules/staff/staff.routes';
import memberRoutes from './modules/members/member.routes';
dotenv.config();
const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());

app.use("/auth", authRoutes);
app.use('/org',orgRoutes);
app.use("/staff",staffRoutes);
app.use("/members",memberRoutes);

app.listen(process.env.PORT, () => {
  console.log("App is running on PORT:", process.env.PORT);
});
