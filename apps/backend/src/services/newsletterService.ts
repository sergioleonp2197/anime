import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { env } from "../config/env.js";
import type { NewsletterLead } from "../types.js";

const dirname = path.dirname(fileURLToPath(import.meta.url));
const defaultStorePath = path.resolve(dirname, "../../data/subscribers.json");
const leadsFilePath = env.NEWSLETTER_STORE_PATH || defaultStorePath;

async function ensureStore(): Promise<void> {
  const parent = path.dirname(leadsFilePath);
  await mkdir(parent, { recursive: true });

  try {
    await readFile(leadsFilePath, "utf8");
  } catch {
    await writeFile(leadsFilePath, "[]", "utf8");
  }
}

async function readLeads(): Promise<NewsletterLead[]> {
  await ensureStore();
  const raw = await readFile(leadsFilePath, "utf8");

  try {
    const parsed = JSON.parse(raw) as NewsletterLead[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeLeads(leads: NewsletterLead[]): Promise<void> {
  await writeFile(leadsFilePath, JSON.stringify(leads, null, 2), "utf8");
}

export async function subscribeToNewsletter(email: string, source: string, acceptedTerms: boolean): Promise<{ created: boolean }> {
  const leads = await readLeads();
  const normalizedEmail = email.trim().toLowerCase();

  const exists = leads.some((lead) => lead.email === normalizedEmail);
  if (exists) {
    return { created: false };
  }

  leads.push({
    email: normalizedEmail,
    source,
    acceptedTerms,
    createdAt: new Date().toISOString()
  });

  await writeLeads(leads);
  return { created: true };
}

export async function getNewsletterMetrics(): Promise<{ subscribers: number }> {
  const leads = await readLeads();
  return {
    subscribers: leads.length
  };
}
