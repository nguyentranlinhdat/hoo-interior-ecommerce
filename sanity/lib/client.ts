import { createClient } from "next-sanity";

import { apiVersion, dataset, projectId } from "../env";

// Read-only client (for fetching data)
export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: "2024-01-01",
  useCdn: false, // 👈 quan trọng (tránh cache + auth lỗi)
  token: process.env.SANITY_API_WRITE_TOKEN, // 👈 FIX CHÍNH
});

// Write client (for mutations - used in webhooks/server actions)
export const writeClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  token: process.env.SANITY_API_WRITE_TOKEN,
});
