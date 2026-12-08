import mongoose from "mongoose"

const urlSchema = new mongoose.Schema(
  {
    originalUrl: {
      required: true,
      type: String,
    },
    shortCode: {
      type: String,
      required: true,
    },
    clicks: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true, //it maintain when db update
  });
  const urlModel = mongoose.model("urls",urlSchema)
  export default urlModel