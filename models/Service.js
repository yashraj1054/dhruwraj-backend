import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema({
  title: String,
  description: String,
  detaildescription: String,
  image: String,
});

export default mongoose.model(
  "Service",
  serviceSchema,
  "services" 
);
