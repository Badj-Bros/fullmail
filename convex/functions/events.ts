// convex/functions/events.ts
import { action, mutation } from '../_generated/server';
import { v } from 'convex/values';
import { internal, api } from '../_generated/api';
import { generateToken } from '../utils/token';
import { sendEmail } from './resend';

export const sendInvitations = action({
  args: {
    eventId: v.id('events'),
    title: v.string(),
    description: v.string(),
    tokens: v.array(v.object({ email: v.string(), token: v.string() })),
  },
  handler: async (ctx, args) => {
    for (const { email, token } of args.tokens) {
      const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "localhost:3000";
      const isLocal = baseUrl.includes("localhost") || baseUrl.includes("127.0.0.1");
      const protocol = isLocal ? "http" : "https";
      const link = `${protocol}://${baseUrl}/events/rsvp?token=${token}`;

      await ctx.runAction(api.functions.resend.sendEmail, {
        to: email,
        subject: `Invitation: ${args.title}`,
        html: `<p>${args.description}</p><p><a href="${link}">RSVP here</a></p>`,
      });
    }
  },
});

export const createEvent = mutation({
  args: {
    organizer: v.string(),
    title: v.string(),
    description: v.string(),
    date: v.string(),
    guests: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    const eventId = await ctx.db.insert('events', {
      organizer: args.organizer,
      title: args.title,
      description: args.description,
      date: args.date,
      guests: args.guests,
    });

    // Insert RSVP rows
    const tokens: { email: string; token: string }[] = [];

    for (const email of args.guests) {
      const token = generateToken();
      tokens.push({ email, token });

      await ctx.db.insert('rsvps', {
        eventId,
        email,
        token,
        status: 'pending',
      });
    }

    // Call an action to send emails (from the client or another action)
    await ctx.scheduler.runAfter(0, api.functions.events.sendInvitations, {
      eventId,
      title: args.title,
      description: args.description,
      tokens,
    });

    return eventId;
  },
});

export const rsvp = mutation({
  args: {
    token: v.string(),
    response: v.union(v.literal('yes'), v.literal('no')),
  },
  handler: async (ctx, args) => {
    const rsvp = await ctx.db
      .query('rsvps')
      .filter((q) => q.eq(q.field('token'), args.token))
      .unique();

    if (!rsvp) throw new Error('Invalid RSVP token');

    await ctx.db.patch(rsvp._id, { status: args.response });
  },
});