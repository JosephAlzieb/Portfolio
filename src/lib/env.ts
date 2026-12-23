export type ImprintData = {
  street: string;
  postalCode: string;
  city: string;
  email: string;
  phone?: string;
};

export type ImprintResult = { imprint: ImprintData } | { missing: string[] };

const REQUIRED_IMPRINT_VARS = ["IMPRINT_STREET", "IMPRINT_POSTAL_CODE", "IMPRINT_CITY"] as const;

function findMissingImprintVars(env: Record<string, string | undefined>): string[] {
  return REQUIRED_IMPRINT_VARS.filter((name) => !env[name]?.trim());
}

export function readImprint(
  env: Record<string, string | undefined>,
  fallbackEmail: string,
): ImprintData {
  const missing = findMissingImprintVars(env);
  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(", ")}`);
  }

  return {
    street: env.IMPRINT_STREET!.trim(),
    postalCode: env.IMPRINT_POSTAL_CODE!.trim(),
    city: env.IMPRINT_CITY!.trim(),
    email: env.IMPRINT_EMAIL?.trim() || fallbackEmail,
    phone: env.IMPRINT_PHONE?.trim() || undefined,
  };
}

/**
 * Production builds must never publish an incomplete legal notice, so they fail.
 * Outside production the missing variables are reported for an on-page notice instead.
 */
export function loadImprint(
  env: Record<string, string | undefined>,
  fallbackEmail: string,
  nodeEnv: string | undefined,
): ImprintResult {
  const missing = findMissingImprintVars(env);
  if (missing.length > 0 && nodeEnv !== "production") return { missing };
  return { imprint: readImprint(env, fallbackEmail) };
}

export function formspreeEndpoint(formId: string | undefined): string | null {
  const id = formId?.trim();
  return id ? `https://formspree.io/f/${id}` : null;
}
