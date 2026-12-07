import type { ContactInput, ContactSubmission } from "@/types/vaybik";

const CONTACT_STORAGE_KEY = "vaybik_contact_submissions_v1";

/**
 * ContactService encapsulates contact inquiry submissions.
 * Currently persists inquiries locally and simulates async delivery.
 * Replace `submit` implementation with `fetch('/api/contact', { method: 'POST', ... })`
 * when connecting a real email provider or CRM backend.
 */
export const ContactService = {
  async submit(input: ContactInput): Promise<ContactSubmission> {
    await new Promise((resolve) => setTimeout(resolve, 450));

    const submission: ContactSubmission = {
      id: `msg-${Date.now()}`,
      name: input.name.trim(),
      email: input.email.trim(),
      message: input.message.trim(),
      submittedAt: new Date().toISOString(),
    };

    if (typeof window !== "undefined") {
      try {
        const raw = window.localStorage.getItem(CONTACT_STORAGE_KEY);
        const existing: ContactSubmission[] = raw ? JSON.parse(raw) : [];
        window.localStorage.setItem(
          CONTACT_STORAGE_KEY,
          JSON.stringify([submission, ...existing].slice(0, 20)),
        );
      } catch {
        // Ignore storage write errors gracefully
      }
    }

    return submission;
  },
};
