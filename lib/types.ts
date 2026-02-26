export type Deal = {
  id: string;
  name: string;
  stage: string;
  sector: string | null;
  description: string | null;
  website: string | null;
  linkedinUrl: string | null;
  foundedYear: number | null;
  hqCity: string | null;
  hqState: string | null;
  teamSizeEst: number | null;
  arrEst: string | null;
  raiseAmount: string | null;
  raiseType: string | null;
  leadSource: string | null;
  score: number | null;
  decision: string | null;
  createdAt: string | Date | null;
  updatedAt: string | Date | null;
  lastActivity: string | Date | null;
  archived: boolean | null;
  ddChecklist: Record<string, boolean> | null;
};

export type Contact = {
  id: string;
  dealId: string;
  name: string;
  title: string | null;
  email: string | null;
  linkedinUrl: string | null;
  isPrimary: boolean | null;
  notes: string | null;
  createdAt: string | Date | null;
};

export type DealNote = {
  id: string;
  dealId: string;
  content: string;
  noteType: string | null;
  createdAt: string | Date | null;
  updatedAt: string | Date | null;
};

export type DealDocument = {
  id: string;
  dealId: string;
  title: string;
  url: string | null;
  docType: string | null;
  createdAt: string | Date | null;
};

export type DealEmail = {
  id: string;
  dealId: string;
  gmailThreadId: string | null;
  subject: string | null;
  snippet: string | null;
  fromAddress: string | null;
  receivedAt: string | Date | null;
  linkedAt: string | Date | null;
};
