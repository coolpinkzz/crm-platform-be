import mongoose from 'mongoose';

const organizationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ["gym", "academy", "tuition"],
    },
    ownerName: {
      type: String,
    },
    email: {
      type: String,
      unique: true,
    },
    phone: {
      type: String,
    },
    address: {
      type: String,
    },
    subscriptionStatus: {
      type: String,
      default: "active",
    },
  },
  {
    timestamps:true
  }
);

export default mongoose.model('organization',organizationSchema)
