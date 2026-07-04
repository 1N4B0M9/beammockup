import type { DealFlow, Message, OfferMessage, OfferTerms } from "./types";

export type OfferFieldKey = keyof Omit<OfferTerms, "id">;

export const OFFER_FIELD_LABELS: Record<OfferFieldKey, string> = {
  deliverables: "Deliverables",
  compensation: "Compensation",
  currency: "Currency",
  draftDue: "Draft due",
  publishDate: "Publish date",
  usageRights: "Usage rights",
  exclusivity: "Exclusivity",
  revisions: "Revisions",
  notes: "Notes",
};

export function formatCurrency(amount: number, currency: string): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatTime(dateStr: string): string {
  return new Date(dateStr).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}

export function formatRelativeTime(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return formatDate(dateStr);
}

export function getOfferDiff(
  current: OfferTerms,
  previous?: OfferTerms
): OfferFieldKey[] {
  if (!previous) return [];
  const fields: OfferFieldKey[] = [
    "deliverables",
    "compensation",
    "currency",
    "draftDue",
    "publishDate",
    "usageRights",
    "exclusivity",
    "revisions",
    "notes",
  ];
  return fields.filter((field) => current[field] !== previous[field]);
}

export function findTermsById(
  messages: Message[],
  termsId?: string
): OfferTerms | undefined {
  if (!termsId) return undefined;
  for (const msg of messages) {
    if (msg.kind === "offer" && msg.terms.id === termsId) {
      return msg.terms;
    }
  }
  return undefined;
}

export function getLatestOffer(deal: DealFlow): OfferMessage | undefined {
  const offers = deal.messages.filter(
    (m): m is OfferMessage => m.kind === "offer"
  );
  return offers[offers.length - 1];
}

export function getCurrentTerms(deal: DealFlow): OfferTerms | undefined {
  if (deal.agreedTerms) return deal.agreedTerms;
  const latest = getLatestOffer(deal);
  return latest?.terms;
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}
