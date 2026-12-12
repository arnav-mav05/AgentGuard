import mongoose, { Schema, Document, Model } from "mongoose";

export type RuleAction = "ALLOW" | "BLOCK" | "PAUSE";
export type SeverityLevel = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export interface IPolicyRule extends Document {
  // Jab MongoDB koi rule save karta hai, toh wo khud se usme kuch extra cheezein jod deta hai—jaise _id, .save(), .deleteOne(). Ye saari cheezein Mongoose ke Document type ke andar likhi hoti hain.
  name: string;
  description: string;
  toolPattern: string; // e.g., "sql_database", "email_tool", or "*" for all tools
  keywordPattern: string; // e.g., "DELETE", "DROP", "SELECT", "refund"
  action: RuleAction; // ALLOW, BLOCK, or PAUSE (human approval)
  severity: SeverityLevel;
  priority: number; // Higher number = checked first
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const PolicyRuleSchema = new Schema<IPolicyRule>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    toolPattern: {
      type: String,
      required: true,
      default: "*",
      trim: true,
    },
    keywordPattern: {
      type: String,
      required: true,
      trim: true,
    },
    action: {
      type: String,
      enum: ["ALLOW", "BLOCK", "PAUSE"],
      required: true,
    },
    severity: {
      type: String,
      enum: ["LOW", "MEDIUM", "HIGH", "CRITICAL"],
      default: "MEDIUM",
    },
    priority: {
      type: Number,
      default: 10,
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

const PolicyRule: Model<IPolicyRule> =
  mongoose.models.PolicyRule ||
  mongoose.model<IPolicyRule>("PolicyRule", PolicyRuleSchema);

export default PolicyRule;
