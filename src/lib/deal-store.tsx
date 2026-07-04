"use client";

import {
  createContext,
  useContext,
  useReducer,
  type Dispatch,
  type ReactNode,
} from "react";
import { initialDealFlow } from "./mock-data";
import { generateId } from "./offer-utils";
import type {
  DealFlow,
  FlowAction,
  FlowState,
  Message,
  OfferMessage,
  OfferTerms,
  TimelineEvent,
} from "./types";

function completeCurrentTimelineStep(timeline: TimelineEvent[]): TimelineEvent[] {
  return timeline.map((event, i) => {
    if (i === timeline.findIndex((e) => !e.completed)) {
      return { ...event, completed: true, timestamp: new Date().toISOString() };
    }
    return event;
  });
}

function markOffersStale(messages: Message[], exceptId?: string): Message[] {
  return messages.map((m) => {
    if (m.kind === "offer" && m.id !== exceptId && m.offerStatus === "proposed") {
      return { ...m, offerStatus: "countered" as const };
    }
    return m;
  });
}

function flowReducer(state: FlowState, action: FlowAction): FlowState {
  const deal = state.deal;

  switch (action.type) {
    case "SUBMIT_INTAKE": {
      const intakeMsg: Message = {
        id: generateId(),
        kind: "intake",
        intake: action.intake,
        createdAt: new Date().toISOString(),
        read: true,
      };
      const systemMsg: Message = {
        id: generateId(),
        kind: "system",
        body: "Intake form submitted. How would you like to connect with Alex?",
        createdAt: new Date().toISOString(),
        read: true,
      };
      return {
        deal: {
          ...deal,
          campaignTitle: action.campaignTitle,
          intake: action.intake,
          step: "path_choice",
          status: "intake_received",
          messages: [intakeMsg, systemMsg],
          timeline: completeCurrentTimelineStep(deal.timeline),
        },
      };
    }

    case "CHOOSE_PATH": {
      const pathLabel =
        action.path === "call"
          ? "You chose to schedule a call."
          : "You chose to continue chatting asynchronously.";
      const systemMsg: Message = {
        id: generateId(),
        kind: "system",
        body: pathLabel,
        createdAt: new Date().toISOString(),
        read: true,
      };

      const creatorWelcome: Message | null =
        action.path === "async"
          ? {
              id: generateId(),
              kind: "text",
              sender: "creator",
              body: "Hey Sarah! Thanks for reaching out about the SPF launch — I read through your intake and I'm interested. What questions do you have for me?",
              createdAt: new Date().toISOString(),
              read: true,
            }
          : null;

      return {
        deal: {
          ...deal,
          step: "conversation",
          connectionPath: action.path,
          status: action.path === "async" ? "in_discussion" : "intake_received",
          messages: [
            ...deal.messages,
            systemMsg,
            ...(creatorWelcome ? [creatorWelcome] : []),
          ],
          timeline: completeCurrentTimelineStep(deal.timeline),
        },
      };
    }

    case "SCHEDULE_CALL": {
      const systemMsg: Message = {
        id: generateId(),
        kind: "system",
        body: `Call scheduled for ${action.duration}. Alex will receive a calendar invite.`,
        createdAt: new Date().toISOString(),
        read: true,
      };
      const creatorConfirm: Message = {
        id: generateId(),
        kind: "text",
        sender: "creator",
        body: "Looking forward to our call! I'll review your intake beforehand — feel free to drop any extra context here in the meantime.",
        createdAt: new Date().toISOString(),
        read: true,
      };
      return {
        deal: {
          ...deal,
          step: "conversation",
          status: "in_discussion",
          kickoffCall: {
            scheduledAt: action.scheduledAt,
            duration: action.duration,
          },
          messages: [...deal.messages, systemMsg, creatorConfirm],
          timeline: deal.timeline.map((e) =>
            e.label === "Choose how to connect" && !e.completed
              ? { ...e, completed: true, timestamp: new Date().toISOString() }
              : e
          ),
        },
      };
    }

    case "SEND_MESSAGE": {
      const msg: Message = {
        id: generateId(),
        kind: "text",
        sender: "brand",
        body: action.body,
        createdAt: new Date().toISOString(),
        read: false,
      };
      return {
        deal: {
          ...deal,
          status:
            deal.status === "intake_received" ? "in_discussion" : deal.status,
          messages: [...deal.messages, msg],
        },
      };
    }

    case "MAKE_OFFER": {
      const termsId = generateId();
      const offerMsg: OfferMessage = {
        id: generateId(),
        kind: "offer",
        terms: { ...action.terms, id: termsId },
        direction: "brand",
        offerStatus: "proposed",
        createdAt: new Date().toISOString(),
        read: false,
      };
      const systemMsg: Message = {
        id: generateId(),
        kind: "system",
        body: "You sent an offer.",
        createdAt: new Date().toISOString(),
        read: true,
      };
      return {
        deal: {
          ...deal,
          status: "offer_on_table",
          messages: [...markOffersStale(deal.messages), systemMsg, offerMsg],
        },
      };
    }

    case "COUNTER_OFFER": {
      const existingOffer = deal.messages.find((m) => m.id === action.messageId);
      const previousTermsId =
        existingOffer?.kind === "offer" ? existingOffer.terms.id : undefined;

      const counterMsg: OfferMessage = {
        id: generateId(),
        kind: "offer",
        terms: { ...action.terms, id: generateId() },
        direction: "brand",
        offerStatus: "proposed",
        previousTermsId,
        createdAt: new Date().toISOString(),
        read: false,
      };
      const systemMsg: Message = {
        id: generateId(),
        kind: "system",
        body: "You sent a counter offer.",
        createdAt: new Date().toISOString(),
        read: true,
      };
      return {
        deal: {
          ...deal,
          status: "counter_pending",
          messages: [
            ...markOffersStale(deal.messages, action.messageId).map((m) =>
              m.id === action.messageId && m.kind === "offer"
                ? { ...m, offerStatus: "countered" as const }
                : m
            ),
            systemMsg,
            counterMsg,
          ],
        },
      };
    }

    case "ACCEPT_OFFER": {
      const offer = deal.messages.find(
        (m): m is OfferMessage => m.id === action.messageId && m.kind === "offer"
      );
      if (!offer) return state;

      const systemMsg: Message = {
        id: generateId(),
        kind: "system",
        body: "You accepted the offer. Deal terms are locked.",
        createdAt: new Date().toISOString(),
        read: true,
      };
      return {
        deal: {
          ...deal,
          status: "accepted",
          agreedTerms: offer.terms,
          messages: [
            ...deal.messages.map((m) =>
              m.id === action.messageId && m.kind === "offer"
                ? { ...m, offerStatus: "accepted" as const }
                : m
            ),
            systemMsg,
          ],
          timeline: completeCurrentTimelineStep(deal.timeline),
        },
      };
    }

    case "DECLINE_OFFER": {
      const systemMsg: Message = {
        id: generateId(),
        kind: "system",
        body: "You declined the offer.",
        createdAt: new Date().toISOString(),
        read: true,
      };
      return {
        deal: {
          ...deal,
          status: "declined",
          messages: [
            ...deal.messages.map((m) =>
              m.id === action.messageId && m.kind === "offer"
                ? { ...m, offerStatus: "declined" as const }
                : m
            ),
            systemMsg,
          ],
        },
      };
    }

    default:
      return state;
  }
}

interface FlowContextValue {
  deal: DealFlow;
  dispatch: Dispatch<FlowAction>;
}

const FlowContext = createContext<FlowContextValue | null>(null);

export function DealProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(flowReducer, { deal: initialDealFlow });

  return (
    <FlowContext.Provider value={{ deal: state.deal, dispatch }}>
      {children}
    </FlowContext.Provider>
  );
}

export function useDeals() {
  const ctx = useContext(FlowContext);
  if (!ctx) throw new Error("useDeals must be used within DealProvider");
  return ctx;
}

export type { OfferTerms };
