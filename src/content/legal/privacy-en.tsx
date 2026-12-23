import type { ImprintData } from "@/lib/env";
import { personalInfo } from "@/lib/data";

const externalLinkProps = { target: "_blank", rel: "noreferrer noopener" } as const;

export default function PrivacyEn({ imprint }: { imprint: ImprintData }) {
  return (
    <>
      <section className="space-y-3">
        <h2>1. Controller</h2>
        <address className="not-italic">
          {personalInfo.name}
          <br />
          {imprint.street}, {imprint.postalCode} {imprint.city}, Germany
          <br />
          Email: <a href={`mailto:${imprint.email}`}>{imprint.email}</a>
        </address>
      </section>

      <section className="space-y-3">
        <h2>2. Hosting</h2>
        <p>
          This website is hosted by Vercel Inc. (440 N Barranca Ave #4133, Covina, CA 91723, USA).
          On every visit, Vercel processes technically necessary data such as your IP address, time
          of access, requested page and browser information to deliver and secure the website
          (Article 6(1)(f) GDPR). This data is kept only as long as needed for that purpose. Vercel
          processes data in the USA and is certified under the EU-U.S. Data Privacy Framework.{" "}
          <a href="https://vercel.com/legal/privacy-notice" {...externalLinkProps}>
            Vercel privacy notice
          </a>
        </p>
      </section>

      <section className="space-y-3">
        <h2>3. Contacting me</h2>
        <p>
          If you write to me via the contact form or by email, I process your name, email address and
          message to answer your inquiry (Article 6(1)(b) GDPR for inquiries about a potential
          project, otherwise Article 6(1)(f) GDPR). I delete the data once the inquiry has been
          handled and no statutory retention obligations apply.
        </p>
        <p>
          The form is sent via Formspree, Inc. (USA), which forwards the message to my mailbox.
          Formspree uses EU Standard Contractual Clauses for the transfer to the USA. My mailbox is
          hosted by Google (Gmail), so Google also processes the message.{" "}
          <a href="https://formspree.io/legal/privacy-policy" {...externalLinkProps}>
            Formspree privacy policy
          </a>
          {" · "}
          <a href="https://policies.google.com/privacy?hl=en" {...externalLinkProps}>
            Google privacy policy
          </a>
        </p>
      </section>

      <section className="space-y-3">
        <h2>4. Storage in your browser</h2>
        <p>
          When you switch between the light and dark theme, your choice is saved under the{" "}
          <code>theme</code> key in your browser’s <code>localStorage</code> (Section 25(2) no. 2
          TDDDG). The value never leaves your device. This website sets no cookies and uses no
          tracking.
        </p>
      </section>

      <section className="space-y-3">
        <h2>5. Your rights</h2>
        <p>
          You have the right to access, rectification, erasure, restriction of processing, data
          portability and to object to processing based on Article 6(1)(f) GDPR (Articles 15–21
          GDPR). To exercise them, contact the email address above. You may also lodge a complaint
          with a data protection authority, for example the{" "}
          <a href="https://www.ldi.nrw.de/beschwerde" {...externalLinkProps}>
            State Commissioner for Data Protection and Freedom of Information NRW
          </a>
          .
        </p>
      </section>

      <p className="text-sm">Last updated: December 2026</p>
    </>
  );
}
