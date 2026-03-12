import mongoose from "mongoose";

export enum StaffRole {
  ADMIN = "admin",
  MANAGER = "manager",
  TRAINER = "trainer",
  RECEPTIONIST = "receptionist",
}

const staffSchema = new mongoose.Schema(
  {
    name: {
      type: String,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    phone: {
      type: String,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: Object.values(StaffRole),
      default: StaffRole.TRAINER,
    },
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("Staff", staffSchema);
