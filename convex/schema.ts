// convex/schema.ts
import { defineSchema, defineTable } from 'convex/server';
import { v } from 'convex/values';

export default defineSchema({
  magicLinks: defineTable({
    email: v.string(),
    token: v.string(),
    expiration: v.number(),
    used: v.boolean(),
  }).index("by_token", ["token"]),

  users: defineTable({
    email: v.string(),
    createdAt: v.number(),
  }),

  feedbackRequests: defineTable({
    senderEmail: v.string(),
    recipientEmail: v.string(),
    message: v.string(),
    token: v.string(),
  }),

  feedbackResponses: defineTable({
    requestId: v.id('feedbackRequests'),
    content: v.string(),
    createdAt: v.number(),
  }),

  events: defineTable({
    organizer: v.string(),
    title: v.string(),
    description: v.string(),
    date: v.string(),
    guests: v.array(v.string()),
  }),

  rsvps: defineTable({
    eventId: v.id('events'),
    email: v.string(),
    token: v.string(),
    status: v.union(
      v.literal('pending'),
      v.literal('yes'),
      v.literal('no')
    ),
  }),

  subscribers: defineTable({
    email: v.string(),
  }),
});
