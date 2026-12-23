import type { ImprintData } from "@/lib/env";

export type ImprintLabels = {
  businessName: string;
  addressHeading: string;
  country: string;
  contactHeading: string;
  emailLabel: string;
  phoneLabel: string;
};

export default function ImprintContent({
  imprint,
  labels,
}: {
  imprint: ImprintData;
  labels: ImprintLabels;
}) {
  const phoneHref = imprint.phone?.replace(/[^\d+]/g, "");

  return (
    <>
      <section className="space-y-3">
        <h2>{labels.addressHeading}</h2>
        <address className="not-italic">
          <strong className="text-foreground">{labels.businessName}</strong>
          <br />
          {imprint.street}
          <br />
          {imprint.postalCode} {imprint.city}
          <br />
          {labels.country}
        </address>
      </section>

      <section className="space-y-3">
        <h2>{labels.contactHeading}</h2>
        <p>
          {labels.emailLabel}: <a href={`mailto:${imprint.email}`}>{imprint.email}</a>
        </p>
        {imprint.phone && phoneHref && (
          <p>
            {labels.phoneLabel}: <a href={`tel:${phoneHref}`}>{imprint.phone}</a>
          </p>
        )}
      </section>
    </>
  );
}
