import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const createBudget = mutation({
    args: {
      title: v.string(),
      amount: v.number(),
      icon: v.string(),
      createdBy: v.string()
    },
    handler: async (ctx, args) => {
      await ctx.db.insert("budget", { ...args });
    },
  });
  export const getBudget = query({
    handler: async (ctx, args) => {
        return await ctx.db.query("budget").collect();
    },
  })
  export const getBudgetInfo = query({
    args: { budgetId: v.id("budget") },
  handler: async (ctx, args) => {
    // 1. Get the budget document
    const budget = await ctx.db.get(args.budgetId);

    // 2. Get all expenses related to this budget
    const expenses = await ctx.db
      .query("expense")
      .withIndex("by_budgetId", q => q.eq("budgetId", args.budgetId))
      .collect();

    // 3. Return combined result
    return { 
      budgetId: args.budgetId,
      total: budget?.amount, 
      expense: expenses?.map(e => e.amount).reduce((a, b) => a + b, 0) || 0,
      budgetName: budget?.title,
      icon: budget?.icon
     };
  },
  })
  export const getCountbudget = query({

    handler: async (ctx,args) => {
      const budgets = await ctx.db.query("budget").collect();
      return budgets.reduce((sum, budget) => sum + budget.amount, 0);
    },
  })
 export const getBudgetList = query({

    handler: async (ctx, args) => {
      // Fetch all expenses
      const expenses = await ctx.db.query("expense").collect();
  
      // Group by budgetId and sum amounts
      const totals: Record<string, number> = {};
      for (const expense of expenses) {
        const budgetId = expense.budgetId;
        totals[budgetId] = (totals[budgetId] ?? 0) + expense.amount;
      }
  
      // Optionally, join with budget table to get budget details
      const results = await Promise.all(
        Object.entries(totals).map(async ([budgetId, expense]) => {
          const budget = await ctx.db.get(budgetId as any);
          return {
            budgetId,
            total: budget?.amount || 0,
            expense,
            budgetName: budget?.title,
            icon: (budget && "icon" in budget) ? budget.icon : undefined // or any other budget field
          };
        })
      );
      return results;
    },
  });
  export const deleteBudget = mutation({
    args: { budgetId: v.id("budget") },
    handler: async (ctx, args) => {
      await ctx.db.delete(args.budgetId);
    },
  });
  export const updateBudget = mutation({
    args: {
      budgetId: v.id("budget"),
      title: v.string(),
      amount: v.number(),
      icon: v.string(),
      createdBy: v.string(),
    },
    handler: async (ctx, args) => {
      const { title, amount, icon, createdBy } = args;
      await ctx.db.replace(args.budgetId, { title, amount, icon, createdBy });
    }
  })