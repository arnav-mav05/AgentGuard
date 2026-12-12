import PolicyRule from "@/models/PolicyRule";

export const DEFAULT_RULES = [
  {
    name: "Block Table Drops",
    description:
      "Immediately block any SQL DROP or TRUNCATE operations to prevent total data loss.",
    toolPattern: "sql",
    keywordPattern: "DROP",
    action: "BLOCK" as const,
    severity: "CRITICAL" as const,
    priority: 100,
    isActive: true,
  },
  {
    name: "Pause Destructive Deletes",
    description:
      "Require human approval before an AI agent can delete records from a database.",
    toolPattern: "sql",
    keywordPattern: "DELETE",
    action: "PAUSE" as const,
    severity: "HIGH" as const,
    priority: 90,
    isActive: true,
  },
  {
    name: "Pause High-Value Refunds",
    description:
      "Require human sign-off before issuing Stripe or payment refunds.",
    toolPattern: "stripe",
    keywordPattern: "refund",
    action: "PAUSE" as const,
    severity: "HIGH" as const,
    priority: 85,
    isActive: true,
  },
  {
    name: "Block Secret Key Leaks",
    description:
      "Block any outgoing tool call that contains API keys or passwords in the payload.",
    toolPattern: "*",
    keywordPattern: "sk-",
    action: "BLOCK" as const,
    severity: "CRITICAL" as const,
    priority: 95,
    isActive: true,
  },
  {
    name: "Allow Read-Only Queries",
    description:
      "Automatically allow safe SELECT and GET read operations without friction.",
    toolPattern: "*",
    keywordPattern: "SELECT",
    action: "ALLOW" as const,
    severity: "LOW" as const,
    priority: 10,
    isActive: true,
  },
];

export async function seedDefaultRules() {
  const existingCount = await PolicyRule.countDocuments();

  if (existingCount > 0) {
    return {
      seeded: false,
      message: "Rules already exist in database.",
      count: existingCount,
    };
  }

  const created = await PolicyRule.insertMany(DEFAULT_RULES);
  return {
    seeded: true,
    message: "Default firewall rules inserted successfully.",
    count: created.length,
    rules: created,
  };
}
