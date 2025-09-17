import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  budget: defineTable({
    title: v.string(),
    amount: v.number(),
    icon: v.string(),
    createdBy: v.string(),
  }).index("byCreatedBy", ["createdBy"]),
  expense: defineTable({
    title: v.string(),
    amount: v.number(),
    budgetId: v.id('budget'),
    createdBy: v.string(),
  }).index("by_budgetId", ["budgetId"]),
});
