import type { LeadSource, LeadStatus } from "@jjmvp/shared";

export type TrialClass = {
  id: string;
  scheduledAt: string;
  attended: boolean;
  teacherNotes: string | null;
};

export type FollowUp = {
  id: string;
  type: "POS_CONTATO" | "POS_AULA" | "LEMBRETE" | "CONVERSAO" | "REATIVACAO";
  message: string;
  sentAt: string | null;
  response: string | null;
  createdAt: string;
};

export type LeadEvent = {
  id: string;
  type: string;
  description: string;
  metadata: string | null;
  createdAt: string;
};

export type LeadAnswer = {
  id: string;
  questionKey: string;
  questionText: string;
  answer: string;
};

export type Lead = {
  id: string;
  name: string;
  phone: string;
  age: number | null;
  status: LeadStatus;
  source: LeadSource;
  mainGoal: string | null;
  interestReason: string | null;
  previousExperience: string | null;
  physicalLimitation: string | null;
  availability: string | null;
  expectation: string | null;
  questions: string | null;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
  answers?: LeadAnswer[];
  trialClass: TrialClass | null;
  followUps: FollowUp[];
  events?: LeadEvent[];
};

export type Metrics = {
  total: number;
  scheduledClasses: number;
  completedClasses: number;
  enrolled: number;
  lost: number;
  conversionRate: number;
  byStatus: Record<string, number>;
};
