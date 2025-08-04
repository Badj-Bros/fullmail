import { components, internal } from "./_generated/api";
import { Resend, vEmailId, vEmailEvent } from "@convex-dev/resend";
import { internalMutation } from "./_generated/server";
import { v } from "convex/values";

export const resend: Resend = new Resend(components.resend, {
    testMode: false,
    onEmailEvent: internal.sendEmails.handleEmailEvent,
});

export const sendTestEmail = internalMutation({
  args: { email: v.string() },
  handler: async (ctx, args) => {
    await resend.sendEmail(ctx, {
      from: "Acme <onboarding@resend.dev>",
      to: args.email,
      subject: "Welcome",
      html: "This is a test email",
    });
  },
});

export const handleEmailEvent = internalMutation({
    args: {
        id: vEmailId,
        event: vEmailEvent,
        },
  handler: async (ctx, args): Promise<null> => {
    console.log("Got message back!", args.id, args.event);
    return null;
  },
});