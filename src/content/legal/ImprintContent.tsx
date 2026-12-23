import type { ImprintData } from "@/lib/env";

export type ImprintLabels = {
  businessName: string;
  soleProprietor: string;
  addressHeading: string;
  country: string;
  contactHeading: string;
  emailLabel: string;
  phoneLabel: string;
  vatHeading: string;
  vatNotice: string;
  responsibleHeading: string;
  disputeHeading: string;
  disputeNotice: string;
  liabilityHeading: string;
  liabilityNotice: string;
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
        <p>
          <strong className="text-foreground">{labels.businessName}</strong>
          <br />
          {labels.soleProprietor}
        </p>
        <address className="not-italic">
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

      <section className="space-y-3">
        <h2>{labels.vatHeading}</h2>
        <p>{labels.vatNotice}</p>
      </section>

      <section className="space-y-3">
        <h2>{labels.responsibleHeading}</h2>
        <p>
          {labels.businessName}
          <br />
          {imprint.street}
          <br />
          {imprint.postalCode} {imprint.city}
          <br />
          {labels.country}
        </p>
      </section>

      <section className="space-y-3">
        <h2>{labels.disputeHeading}</h2>
        <p>{labels.disputeNotice}</p>
      </section>

      <section className="space-y-3">
        <h2>{labels.liabilityHeading}</h2>
        <p>{labels.liabilityNotice}</p>
      </section>
    </>
  );
}
