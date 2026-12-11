import { formatCurrency } from "@/lib/formatCurrency";

export interface ReceiptEmailInput {
  amountMinorUnits: number;
  currency: string;
  intakeUrl: string;
}

/**
 * Purchase receipt sent to the customer once the Stripe webhook
 * confirms payment. Deliberately minimal — no upsell copy, no
 * marketing — just confirmation of what they paid and the one action
 * they need to take next.
 */
export function buildReceiptEmail(input: ReceiptEmailInput): { subject: string; html: string; text: string } {
  const amount = formatCurrency(input.amountMinorUnits, input.currency);
  const subject = `You're booked: Business Clarity Session (${amount})`;
  const text = `Thanks for booking your Business Clarity Session.\n\nAmount paid: ${amount}\n\nNext step: complete a short pre-session intake so we can prepare.\n${input.intakeUrl}\n\nWe'll reach out within one business day to schedule your session. After your session, your written Business Clarity Plan arrives by email within 48 hours of the session ending (Eastern).\n\nNeed to change plans? Full refund on request before your session is scheduled or up to 48 hours before it starts (Eastern); within 48 hours you can reschedule once for free. If we cancel your session or fail to deliver your written plan within 48 hours of the session end (Eastern), you get a full refund on request.\n\nQuestions? Just reply to this email, or write to hello@bebusinessminded.com — we reply within one business day.`;
  const html = `
    <p>Thanks for booking your Business Clarity Session.</p>
    <p><strong>Amount paid:</strong> ${amount}</p>
    <p><strong>Next step:</strong> complete a short pre-session intake so we can prepare.</p>
    <p><a href="${input.intakeUrl}">Start your intake</a></p>
    <p>We&apos;ll reach out within one business day to schedule your session. After your session, your written Business Clarity Plan arrives by email within 48 hours of the session ending (Eastern).</p>
    <p>Need to change plans? Full refund on request before your session is scheduled or up to 48 hours before it starts (Eastern); within 48 hours you can reschedule once for free. If we cancel your session or fail to deliver your written plan within 48 hours of the session end (Eastern), you get a full refund on request.</p>
    <p>Questions? Just reply to this email, or write to hello@bebusinessminded.com — we reply within one business day.</p>
  `.trim();
  return { subject, html, text };
}

export interface InternalAlertEmailInput {
  purchaseId: string;
  customerEmail: string | null;
  amountMinorUnits: number;
  currency: string;
  fulfillmentUrl: string;
}

/**
 * Internal "a client just completed intake" alert, sent to whoever is
 * configured via CLARITY_INTERNAL_NOTIFICATION_EMAIL (see
 * resendConfig.ts). Links to the internal fulfillment view rather than
 * including intake answers inline, so intake content only ever lives
 * behind the shared-secret-gated view, never in an email inbox.
 */
export function buildInternalAlertEmail(
  input: InternalAlertEmailInput
): { subject: string; html: string; text: string } {
  const amount = formatCurrency(input.amountMinorUnits, input.currency);
  const customer = input.customerEmail ?? "(no email on file)";
  const subject = `New Clarity Session intake: ${customer}`;
  const text = `A client completed intake for their Business Clarity Session.\n\nCustomer: ${customer}\nAmount paid: ${amount}\nPurchase ID: ${input.purchaseId}\n\nView details: ${input.fulfillmentUrl}`;
  const html = `
    <p>A client completed intake for their Business Clarity Session.</p>
    <p><strong>Customer:</strong> ${customer}<br/>
       <strong>Amount paid:</strong> ${amount}<br/>
       <strong>Purchase ID:</strong> ${input.purchaseId}</p>
    <p><a href="${input.fulfillmentUrl}">View details</a></p>
  `.trim();
  return { subject, html, text };
}
