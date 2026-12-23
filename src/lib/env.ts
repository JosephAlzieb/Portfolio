export type ImprintData = {
  street: string;
  postalCode: string;
  city: string;
  email: string;
  phone?: string;
};

export function readImprint(
  env: Record<string, string | undefined>,
  fallbackEmail: string,
): ImprintData {
  const street = env.IMPRINT_STREET?.trim() ?? "";
  const postalCode = env.IMPRINT_POSTAL_CODE?.trim() ?? "";
  const city = env.IMPRINT_CITY?.trim() ?? "";
  const missing = [
    !street && "IMPRINT_STREET",
    !postalCode && "IMPRINT_POSTAL_CODE",
    !city && "IMPRINT_CITY",
  ].filter((name): name is string => Boolean(name));

  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(", ")}`);
  }

  return {
    street,
    postalCode,
    city,
    email: env.IMPRINT_EMAIL?.trim() || fallbackEmail,
    phone: env.IMPRINT_PHONE?.trim() || undefined,
  };
}

export function formspreeEndpoint(formId: string | undefined): string | null {
  const id = formId?.trim();
  return id ? `https://formspree.io/f/${id}` : null;
}
