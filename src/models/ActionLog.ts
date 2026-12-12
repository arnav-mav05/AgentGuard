import mongoose, { Schema, Document, Model } from "mongoose";
import { SeverityLevel } from "./PolicyRule";

export type DecisionStatus = "ALLOWED" | "BLOCKED" | "PAUSED";
export type HumanDecision = "PENDING" | "APPROVED" | "REJECTED" | "N/A";

export interface IActionLog extends Document {
  agentName: string; // e.g., "SupportBot-v2"
  toolName: string; // e.g., "sql_database.execute"
  payload: string; // The actual query or JSON payload the agent sent
  decision: DecisionStatus;
  matchedRuleName: string; // e.g., "Rule #1: Pause Destructive Deletes"
  riskLevel: SeverityLevel;
  humanDecision: HumanDecision;
  reason?: string;
  reviewedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const ActionLogSchema = new Schema<IActionLog>(
  {
    agentName: {
      type: String,
      required: true,
      trim: true,
    },
    toolName: {
      type: String,
      required: true,
      trim: true,
    },
    payload: {
      type: String,
      required: true,
    },
    decision: {
      type: String,
      enum: ["ALLOWED", "BLOCKED", "PAUSED"],
      required: true,
    },
    matchedRuleName: {
      type: String,
      required: true,
      default: "Default Policy",
    },
    riskLevel: {
      type: String,
      enum: ["LOW", "MEDIUM", "HIGH", "CRITICAL"],
      default: "LOW",
    },
    humanDecision: {
      type: String,
      enum: ["PENDING", "APPROVED", "REJECTED", "N/A"],
      default: "N/A",
    },
    reason: {
      type: String,
      trim: true,
    },
    reviewedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  },
);

const ActionLog: Model<IActionLog> =
  mongoose.models.ActionLog ||
  mongoose.model<IActionLog>("ActionLog", ActionLogSchema);

export default ActionLog;
