import "server-only";

export const apiVersion = "2025-02-19";

function requireEnv(name: "SANITY_PROJECT_ID" | "SANITY_DATASET") {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`Missing environment variable: ${name}`);
  return value;
}

export function getSanityTarget() {
  return {
    projectId: requireEnv("SANITY_PROJECT_ID"),
    dataset: requireEnv("SANITY_DATASET"),
  };
}
