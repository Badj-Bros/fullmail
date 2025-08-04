// convex/functions/resend.ts
import { internal } from '../_generated/api';
import { action } from '../_generated/server';
import { v } from 'convex/values';

export const sendEmail = action({
  args: {
    to: v.string(),
    subject: v.string(),
    html: v.string(),
  },
  handler: async (_, args) => {
    const RESEND_API_KEY = process.env.RESEND_API_KEY!;
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'fullmail@resend.dev',
        to: args.to,
        subject: args.subject,
        html: args.html,
      }),
    });

    if (!res.ok) {
      const error = await res.text();
      throw new Error(`Email failed: ${error}`);
    }
  },
});
