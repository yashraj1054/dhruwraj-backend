import express from "express";
import Appointment from "../models/Appointment.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const appointment = await Appointment.create(req.body);
  res.json({ success: true, appointment });
});

export default router;
