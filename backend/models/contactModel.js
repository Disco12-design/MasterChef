import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
  name: { type: String },
  title: { type: String },
  bestDish: { type: [String]},
  contact: { type: Number },
  location: { type: String },
  rate: { type: Number },
  boi: { type: String },
  image: { type: String } 
});

const contactModel =
  mongoose.models.contact || mongoose.model("contact", contactSchema);

export default contactModel;
