// convex/functions/newsletter.ts
import { action, mutation, query } from '../_generated/server';
import { v } from 'convex/values';
import { sendEmail } from './resend';
import { api, internal } from '../_generated/api';

export const subscribe = mutation({
  args: { email: v.string() },
  handler: async (ctx, args) => {
    const exists = await ctx.db
      .query('subscribers')
      .filter((q) => q.eq(q.field('email'), args.email))
      .unique();

    if (!exists) {
      await ctx.db.insert('subscribers', { email: args.email });
    }
  },
});

export const getAll = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query('subscribers').collect();
  },
});

export const sendNewsletter = action({
  args: { message: v.string() },
  handler: async (ctx, args) => {
    // Step 1: call query to get subscriber list (no ctx.db in action!)
    const subscribers = await ctx.runQuery(api.functions.newsletter.getAll, {});

    // Step 2: call action to send email to each
    for (const s of subscribers) {
      await ctx.runAction(api.functions.resend.sendEmail, {
        to: s.email,
        subject: 'Team Update',
        html: `<p>${args.message}</p>`,
      });
    }
  },
});
