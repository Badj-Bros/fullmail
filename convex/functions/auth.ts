// convex/functions/auth.ts
import { internalMutation, mutation, query } from '../_generated/server';
import { v } from 'convex/values';
//import { sendEmail } from '../functions/resend';
import { Id } from '../_generated/dataModel';
import { generateToken } from '../utils/token';
import { internal } from '../_generated/api';

export const sendMagicLink = internalMutation({
  args: { email: v.string() },
  handler: async (ctx, args) => {
    const token = generateToken();
    const expiration = Date.now() + 1000 * 60 * 15; // 15 min

    const id = await ctx.db.insert('magicLinks', {
      email: args.email,
      token,
      expiration,
      used: false,
    });

    const link = `${process.env.NEXT_PUBLIC_BASE_URL}/verify?token=${token}`;
    await ctx.runMutation(internal.functions.resend.sendEmail, {
      to: args.email,
      subject: 'Your Magic Login Link',
      html: `<p>Click <a href="${link}">here</a> to log in.</p>`,
    });

    return id;
  },
});

export const verifyToken = mutation({
  args: { token: v.string() },
  handler: async (ctx, args) => {
    const record = await ctx.db
      .query('magicLinks')
      .filter((q) => q.eq(q.field('token'), args.token))
      .unique();

    if (!record || record.used || Date.now() > record.expiration) {
      throw new Error('Invalid or expired token');
    }

    await ctx.db.patch(record._id, { used: true });

    const userId = await ctx.db.insert('users', {
      email: record.email,
      createdAt: Date.now(),
    });

    return userId;
  },
});
