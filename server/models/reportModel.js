import mongoose from "mongoose";

const reportSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    stock: { type: String, required: true },
    analysis: { type: String, required: true },
    sources: [
      {
        title: String,
        uri: String,
      },
    ],
  },
  { timestamps: true }
);

const reportModel = mongoose.models.Report || mongoose.model("Report", reportSchema);

export default reportModel;


