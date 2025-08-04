// convex/functions/feedback.ts
import { action, mutation, query } from '../_generated/server';
import { v } from 'convex/values';
import { sendEmail } from './resend';
import { generateToken } from '../utils/token';
import { internal, api } from '../_generated/api';

export const saveFeedbackRequest = mutation({
  args: {
    senderEmail: v.string(),
    recipientEmail: v.string(),
    message: v.string(),
    token: v.string(),
  },
  handler: async (ctx, args) => {
    await ctx.db.insert('feedbackRequests', {
      senderEmail: args.senderEmail,
      recipientEmail: args.recipientEmail,
      message: args.message,
      token: args.token,
    });
  },
});

export const createFeedbackRequest = action({
  args: {
    senderEmail: v.string(),
    recipientEmail: v.string(),
    message: v.string(),
  },
  handler: async (ctx, args) => {
    const token = generateToken();

    // Save to DB using mutation
    await ctx.runMutation(api.functions.feedback.saveFeedbackRequest, {
      senderEmail: args.senderEmail,
      recipientEmail: args.recipientEmail,
      message: args.message,
      token,
    });

    // Send email
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "localhost:3000";
    const isLocal = baseUrl.includes("localhost") || baseUrl.includes("127.0.0.1");
    const protocol = isLocal ? "http" : "https";
    const link = `${protocol}://${baseUrl}/feedback/respond?token=${token}`;

    await ctx.runAction(api.functions.resend.sendEmail, {
      to: args.recipientEmail,
      subject: `Feedback request from ${args.senderEmail}`,
      html: `<p>${args.message}</p><p><a href="${link}">Respond to feedback</a></p>`,
    });
  },
});


export const submitFeedback = mutation({
  args: {
    token: v.string(),
    content: v.string(),
  },
  handler: async (ctx, args) => {
    const request = await ctx.db
      .query('feedbackRequests')
      .filter((q) => q.eq(q.field('token'), args.token))
      .unique();

    if (!request) throw new Error('Invalid token');

    await ctx.db.insert('feedbackResponses', {
      requestId: request._id,
      content: args.content,
      createdAt: Date.now(),
    });
  },
});
