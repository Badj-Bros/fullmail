// functions/magicLinks.ts
import { mutation } from "../_generated/server";
import { v } from "convex/values";

export const insert = mutation({
  args: {
    email: v.string(),
    token: v.string(),
    expiration: v.number(),
    used: v.boolean(),
  },
  handler: async (ctx, args): Promise<string> => {
    const id = await ctx.db.insert("magicLinks", args);
    return id;
  },
});

export const verifyMagicLink = mutation({
  args: { token: v.string() },
  handler: async (ctx, args): Promise<string | null> => {
    const now = Date.now();

    const link = await ctx.db
      .query("magicLinks")
      .withIndex("by_token", q => q.eq("token", args.token))
      .unique();

    if (!link) return null;
    if (link.used || link.expiration < now) return null;

    await ctx.db.patch(link._id, { used: true });

    // You could also return or create a session/user ID here
    return link.email;
  },
});