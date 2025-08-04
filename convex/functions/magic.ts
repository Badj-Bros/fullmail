/* convex/functions/magic.ts
import { action } from '../_generated/server';
import { v } from 'convex/values';
import { internal } from '../_generated/api';

export const sendMagicLink = action({
  args: { email: v.string() },
  handler: async (ctx, args): Promise<string> => {
    return await ctx.runAction(internal.functions.auth.sendMagicLink, {
      email: args.email,
    });
  },
});
*/

// functions/magic.ts
import { action } from "../_generated/server";
import { v } from "convex/values";
import { Resend } from "@convex-dev/resend"; // or wherever it's defined
import { components } from "../_generated/api";
import { generateToken } from '../utils/token';
import { api } from "../_generated/api"; // ✅ typed function references

export const resend: Resend = new Resend(components.resend, {
    testMode: false,
});

export const sendMagicLink = action({
  args: { email: v.string() },
  handler: async (ctx, args): Promise<string> => {
    const token = generateToken();
    const expiration = Date.now() + 1000 * 60 * 15; // 15 min

    const id: string = await ctx.runMutation(api.functions.magicLinks.insert, {
      email: args.email,
      token,
      expiration,
      used: false,
    });

    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "localhost:3000";
    const isLocal = baseUrl.includes("localhost") || baseUrl.includes("127.0.0.1");
    const protocol = isLocal ? "http" : "https";
    const link = `${protocol}://${baseUrl}/verify?token=${token}`;
    
    await resend.sendEmail(ctx, {
      from: "onboarding@resend.dev",
      to: args.email,
      subject: "Your Magic Link",
      html: `<p>Click <a href="${link}">here</a> to log in.</p>`,
    });
    return id;
  },
});
