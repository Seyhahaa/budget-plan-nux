import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const createExpense = mutation({
  args: {
        title: v.string(),
        amount: v.number(),
        createdBy: v.string(),
        budgetId: v.id('budget')
      },
      handler: async (ctx, args) => {
        await ctx.db.insert("expense", { ...args});
      },
})
export const get = query({
  // args: {userName: v.optional(v.string())},
  handler: async (ctx,args) => {
    return await ctx.db.query("expense").take(2);
  },
});
export const getByBudget = query({
  args: { budgetId: v.id("budget") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("expense")
      .withIndex("by_budgetId", q => q.eq("budgetId", args.budgetId))
      .collect();
  },
});
export const getAllExpense = query({
 
  handler: async (ctx, args) => {
    const expense = await ctx.db.query("expense").collect();
    return expense.reduce((sum, expense) => sum + expense.amount, 0);
  },
})
export const deleteExpense = mutation({
  args: { expenseId: v.id("expense") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.expenseId);
  },
});
export const updateExpense = mutation({
  args: {
    expenseId: v.id("expense"),
    title: v.string(),
    amount: v.number(),
    budgetId: v.id('budget'),
    createdBy: v.string()
  },
  handler: async (ctx, args) => {
    const { title, amount, budgetId, createdBy } = args;
    await ctx.db.replace(args.expenseId, { title, amount, budgetId, createdBy});
  }
});