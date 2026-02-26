import "dotenv/config";
import { db } from "../lib/db";
import { contacts, dealDocuments, dealNotes, deals } from "../lib/db/schema";

const sampleDeals = [
  {
    name: "MedSync AI",
    stage: "Screening",
    sector: "healthtech",
    description: "AI-enabled care coordination for post-acute providers.",
    raiseAmount: "$2M",
    raiseType: "seed",
    score: 72,
    leadSource: "intro",
  },
  {
    name: "ClaimFlow",
    stage: "Due Diligence",
    sector: "fintech",
    description: "Automated insurance claims workflow for enterprise payers.",
    raiseAmount: "$5M",
    raiseType: "series-a",
    score: 85,
    leadSource: "inbound",
  },
  {
    name: "PocketPT",
    stage: "First Call",
    sector: "healthtech",
    description: "Virtual physical therapy platform for employers.",
    raiseAmount: "$1.5M",
    raiseType: "seed",
    score: 61,
    leadSource: "network",
  },
  {
    name: "CareLink",
    stage: "Decision",
    sector: "medtech",
    description: "Remote monitoring hardware + analytics for chronic care.",
    raiseAmount: "$8M",
    raiseType: "series-a",
    score: 91,
    leadSource: "intro",
  },
  {
    name: "ScriptIQ",
    stage: "Inbound",
    sector: "saas",
    description: "AI-assisted clinical documentation for outpatient clinics.",
    raiseAmount: "$500K",
    raiseType: "pre-seed",
    score: 45,
    leadSource: "inbound",
  },
  {
    name: "BioTrack",
    stage: "Closed Won",
    sector: "medtech",
    description: "Wearable biosensors for continuous vital monitoring.",
    raiseAmount: "$3M",
    raiseType: "seed",
    score: 88,
    leadSource: "intro",
  },
  {
    name: "HealthOS",
    stage: "Closed Lost",
    sector: "healthtech",
    description: "Unified operating system for digital health workflows.",
    raiseAmount: "$10M",
    raiseType: "series-b",
    score: 38,
    leadSource: "inbound",
  },
  {
    name: "NutriAI",
    stage: "Screening",
    sector: "ai/ml",
    description: "Nutrition coaching with personalized AI meal planning.",
    raiseAmount: "$1M",
    raiseType: "seed",
    score: 67,
    leadSource: "cold",
  },
  {
    name: "ClinicalGPT",
    stage: "Due Diligence",
    sector: "ai/ml",
    description: "Large language model tooling for clinical research teams.",
    raiseAmount: "$4M",
    raiseType: "seed",
    score: 79,
    leadSource: "intro",
  },
  {
    name: "DermScan",
    stage: "First Call",
    sector: "healthtech",
    description: "AI dermatoscopy for tele-dermatology clinics.",
    raiseAmount: "$2.5M",
    raiseType: "seed",
    score: 71,
    leadSource: "network",
  },
  {
    name: "InsureBot",
    stage: "Inbound",
    sector: "fintech",
    description: "Conversational AI for small business insurance quoting.",
    raiseAmount: "$750K",
    raiseType: "pre-seed",
    score: 52,
    leadSource: "cold",
  },
  {
    name: "PhysioNow",
    stage: "Decision",
    sector: "healthtech",
    description: "Hybrid MSK care platform with outcomes-based pricing.",
    raiseAmount: "$6M",
    raiseType: "series-a",
    score: 83,
    leadSource: "intro",
  },
];

async function seed() {
  console.log("Seeding database...");

  for (const deal of sampleDeals) {
    const [created] = await db
      .insert(deals)
      .values({
        ...deal,
        ddChecklist: {
          "Pitch deck reviewed": true,
          "Financials reviewed (P&L, balance sheet, projections)": false,
        },
      })
      .returning();

    await db.insert(contacts).values({
      dealId: created.id,
      name: `${deal.name} Founder`,
      title: "CEO",
      email: `founder@${deal.name.replace(/\s+/g, "").toLowerCase()}.com`,
      isPrimary: true,
    });

    await db.insert(dealNotes).values({
      dealId: created.id,
      content: `<p>Initial review for ${deal.name}. Strong early indicators, scheduling next steps.</p>`,
      noteType: "general",
    });

    await db.insert(dealDocuments).values({
      dealId: created.id,
      title: "Pitch Deck",
      url: "https://example.com/pitch-deck",
      docType: "pitch-deck",
    });
  }

  console.log("Seed complete.");
}

seed()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
