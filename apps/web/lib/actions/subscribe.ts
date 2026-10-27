"use server";

import { Resend } from "resend";
import { z } from "zod";

const emailSchema = z.string().email();

export type SubscribeState = {
  status: "idle" | "success" | "error" | "duplicate";
  message: string;
};

/**
 * Subscribes an email to the Headless UI Patterns Masterclass mailing list
 * via Resend Contacts API.
 *
 * Includes honeypot bot detection and Zod email validation.
 * Treats duplicate contacts as success (idempotent).
 *
 * @param prevState - Previous form state from useActionState
 * @param formData - Form submission data containing email and honeypot field
 * @returns Updated state with status and user-facing message
 *
 * @example
 * // Used with useActionState in a client component:
 * const [state, action, isPending] = useActionState(subscribe, initialState)
 */
export async function subscribe(
  prevState: SubscribeState,
  formData: FormData,
): Promise<SubscribeState> {
  // Honeypot: if the hidden "website" field has a value, it's a bot
  const honeypot = formData.get("website");
  if (honeypot) {
    // Return fake success so bots think it worked
    return { status: "success", message: "" };
  }

  const rawEmail = formData.get("email");
  const parsed = emailSchema.safeParse(rawEmail);
  if (!parsed.success) {
    return { status: "error", message: "Please enter a valid email address." };
  }

  const email = parsed.data;
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set");
    return { status: "error", message: "Something went wrong. Try again." };
  }

  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.contacts.create({ email });

    if (error) {
      // Resend returns a specific error for existing contacts
      if (
        error.message?.toLowerCase().includes("already") ||
        error.message?.toLowerCase().includes("exists") ||
        error.message?.toLowerCase().includes("duplicate")
      ) {
        return {
          status: "duplicate",
          message:
            "You're already on the list! Check your inbox for the free lesson.",
        };
      }

      console.error("Resend API error:", error);
      return { status: "error", message: "Something went wrong. Try again." };
    }

    return { status: "success", message: "" };
  } catch (err) {
    console.error("Subscribe error:", err);
    return { status: "error", message: "Something went wrong. Try again." };
  }
}
