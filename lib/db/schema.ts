import {
  boolean,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

export const deals = pgTable("deals", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  stage: text("stage").notNull(),
  sector: text("sector"),
  description: text("description"),
  website: text("website"),
  linkedinUrl: text("linkedin_url"),
  foundedYear: integer("founded_year"),
  hqCity: text("hq_city"),
  hqState: text("hq_state"),
  teamSizeEst: integer("team_size_est"),
  arrEst: text("arr_est"),
  raiseAmount: text("raise_amount"),
  raiseType: text("raise_type"),
  leadSource: text("lead_source"),
  score: integer("score"),
  decision: text("decision"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
  lastActivity: timestamp("last_activity", { withTimezone: true }).defaultNow(),
  archived: boolean("archived").default(false),
  ddChecklist: jsonb("dd_checklist").$type<Record<string, boolean>>().default({}),
});

export const contacts = pgTable("contacts", {
  id: uuid("id").defaultRandom().primaryKey(),
  dealId: uuid("deal_id")
    .notNull()
    .references(() => deals.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  title: text("title"),
  email: text("email"),
  linkedinUrl: text("linkedin_url"),
  isPrimary: boolean("is_primary").default(false),
  notes: text("notes"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export const dealNotes = pgTable("deal_notes", {
  id: uuid("id").defaultRandom().primaryKey(),
  dealId: uuid("deal_id")
    .notNull()
    .references(() => deals.id, { onDelete: "cascade" }),
  content: text("content").notNull(),
  noteType: text("note_type").default("general"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

export const dealEmails = pgTable("deal_emails", {
  id: uuid("id").defaultRandom().primaryKey(),
  dealId: uuid("deal_id")
    .notNull()
    .references(() => deals.id, { onDelete: "cascade" }),
  gmailThreadId: text("gmail_thread_id"),
  subject: text("subject"),
  snippet: text("snippet"),
  fromAddress: text("from_address"),
  receivedAt: timestamp("received_at", { withTimezone: true }),
  linkedAt: timestamp("linked_at", { withTimezone: true }).defaultNow(),
});

export const dealDocuments = pgTable("deal_documents", {
  id: uuid("id").defaultRandom().primaryKey(),
  dealId: uuid("deal_id")
    .notNull()
    .references(() => deals.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  url: text("url"),
  docType: text("doc_type"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});
