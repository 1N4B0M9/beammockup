export type DealStatus =
  | "new_inquiry"
  | "intake_received"
  | "in_discussion"
  | "offer_on_table"
  | "counter_pending"
  | "accepted"
  | "declined"
  | "closed";

export type FlowStep = "intake" | "path_choice" | "conversation";

export type ConnectionPath = "call" | "async";

export type MessageKind = "text" | "system" | "intake" | "offer";

export type OfferDirection = "creator" | "brand";

export type OfferStatus = "proposed" | "countered" | "accepted" | "declined";

export interface Brand {
  name: string;
  handle: string;
  company: string;
  avatar: string;
}

export interface Creator {
  name: string;
  handle: string;
  platforms: string[];
  avatar: string;
  bio: string;
}

export interface IntakeForm {
  campaignGoal: string;
  targetAudience: string;
  budgetRange: string;
  timeline: string;
  deliverables: string;
  additionalNotes: string;
}

export interface OfferTerms {
  id: string;
  deliverables: string;
  compensation: number;
  currency: string;
  draftDue: string;
  publishDate: string;
  usageRights: string;
  exclusivity: string;
  revisions: number;
  notes: string;
}

export interface BaseMessage {
  id: string;
  createdAt: string;
  read: boolean;
}

export interface TextMessage extends BaseMessage {
  kind: "text";
  sender: OfferDirection;
  body: string;
}

export interface SystemMessage extends BaseMessage {
  kind: "system";
  body: string;
}

export interface IntakeMessage extends BaseMessage {
  kind: "intake";
  intake: IntakeForm;
}

export interface OfferMessage extends BaseMessage {
  kind: "offer";
  terms: OfferTerms;
  direction: OfferDirection;
  offerStatus: OfferStatus;
  previousTermsId?: string;
}

export type Message = TextMessage | SystemMessage | IntakeMessage | OfferMessage;

export interface TimelineEvent {
  id: string;
  label: string;
  timestamp: string;
  completed: boolean;
}

export interface DealFlow {
  id: string;
  brand: Brand;
  creator: Creator;
  campaignTitle: string;
  step: FlowStep;
  status: DealStatus;
  connectionPath?: ConnectionPath;
  intake?: IntakeForm;
  messages: Message[];
  agreedTerms?: OfferTerms;
  kickoffCall?: {
    scheduledAt: string;
    duration: string;
  };
  timeline: TimelineEvent[];
}

export interface FlowState {
  deal: DealFlow;
}

export type FlowAction =
  | { type: "SUBMIT_INTAKE"; intake: IntakeForm; campaignTitle: string }
  | { type: "CHOOSE_PATH"; path: ConnectionPath }
  | { type: "SCHEDULE_CALL"; scheduledAt: string; duration: string }
  | { type: "SEND_MESSAGE"; body: string }
  | { type: "MAKE_OFFER"; terms: Omit<OfferTerms, "id"> }
  | {
      type: "COUNTER_OFFER";
      messageId: string;
      terms: Omit<OfferTerms, "id">;
    }
  | { type: "ACCEPT_OFFER"; messageId: string }
  | { type: "DECLINE_OFFER"; messageId: string };
