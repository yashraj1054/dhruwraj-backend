import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema(
  {
    name: String,
    phone: String,
    service: String,
    date: String,
    message: String,
    status: {
      type: String,
      default: "pending",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Appointment", appointmentSchema);
