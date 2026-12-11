import mongoose from "mongoose";

const panelNotificationSchema = new mongoose.Schema(
  {
    recipientId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    recipientRole: {
      type: String,
      enum: ["admin", "subadmin", "franchise", "dealer", "inspection"],
      required: true,
    },
    title: { type: String, required: true },
    message: { type: String, required: true },
    type: { type: String, default: "general" },
    link: { type: String },
    isRead: { type: Boolean, default: false, index: true },
  },
  { timestamps: true }
);

export default mongoose.model("PanelNotification", panelNotificationSchema);