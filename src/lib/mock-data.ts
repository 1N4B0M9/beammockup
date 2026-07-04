import type { DealFlow, IntakeForm } from "./types";

export const exampleIntake: IntakeForm = {
  campaignGoal:
    "Drive awareness for our new mineral SPF line ahead of summer.",
  targetAudience:
    "Women 22–35, skincare enthusiasts, sun-conscious lifestyle.",
  budgetRange: "$2,000 – $4,000",
  timeline: "Content live by August 1",
  deliverables: "2 Reels, 3 Stories, optional TikTok cross-post",
  additionalNotes:
    "We're open to creative direction — authenticity over polish. Happy to ship product samples.",
};

export const initialDealFlow: DealFlow = {
  id: "deal-1",
  brand: {
    name: "Sarah Chen",
    handle: "@sarahchen",
    company: "GlowLab Skincare",
    avatar: "SC",
  },
  creator: {
    name: "Alex Rivera",
    handle: "@alexr",
    platforms: ["Instagram", "TikTok"],
    avatar: "AR",
    bio: "Skincare & wellness creator · 180K followers",
  },
  campaignTitle: "Summer SPF Launch",
  step: "intake",
  status: "new_inquiry",
  messages: [],
  timeline: [
    { id: "t1", label: "Submit intake", timestamp: "", completed: false },
    { id: "t2", label: "Choose how to connect", timestamp: "", completed: false },
    { id: "t3", label: "Discussion", timestamp: "", completed: false },
    { id: "t4", label: "Offer agreed", timestamp: "", completed: false },
  ],
};
