import type { ImprintData } from "@/lib/env";
import { personalInfo } from "@/lib/data";

const externalLinkProps = { target: "_blank", rel: "noreferrer noopener" } as const;

export default function PrivacyEn({ imprint }: { imprint: ImprintData }) {
  const usesGmail = imprint.email.toLowerCase().endsWith("@gmail.com");

  return (
    <>
      <section className="space-y-3">
        <h2>1. Data controller</h2>
        <p>The controller responsible for personal data processed through this website is:</p>
        <address className="not-italic">
          {personalInfo.name}
          <br />
          {imprint.street}
          <br />
          {imprint.postalCode} {imprint.city}, Germany
        </address>
        <p>
          Email: <a href={`mailto:${imprint.email}`}>{imprint.email}</a>
        </p>
      </section>

      <section className="space-y-3">
        <h2>2. Hosting and technical request data</h2>
        <p>
          This website is hosted through Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723,
          USA. When you visit, Vercel processes technical request and log data, including your IP
          address, timestamp, requested URL, browser and device information, and referrer or error
          data. This is required to deliver, maintain, and secure the website.
        </p>
        <p>
          The legal basis is Article 6(1)(f) GDPR (our legitimate interest in the secure and reliable
          operation of the site). Vercel identifies the United States as its primary processing
          region and is currently listed as an active participant in the EU-U.S. Data Privacy
          Framework (DPF). For further transfers, Vercel states that it uses appropriate safeguards,
          such as EU Standard Contractual Clauses, where required. Details are available in the{" "}
          <a href="https://vercel.com/legal/privacy-notice" {...externalLinkProps}>
            Vercel Privacy Notice
          </a>
          , the{" "}
          <a href="https://www.dataprivacyframework.gov/participant/6847" {...externalLinkProps}>
            Vercel DPF listing
          </a>
          {" "}and the{" "}
          <a href="https://vercel.com/legal/dpa" {...externalLinkProps}>
            Vercel Data Processing Addendum (DPA)
          </a>
          . Depending on the data category and applicable contract, Vercel may act as a data
          processor or as an independent controller for service-generated data. The published DPA
          states that it applies to Pro and Enterprise plans.
        </p>
      </section>

      <section className="space-y-3">
        <h2>3. Contact form (Formspree)</h2>
        <p>
          When you submit the contact form, your name, email address, and message are sent over an
          encrypted connection to Formspree, Inc. in the United States. Formspree receives and stores
          the submission to provide its service and forwards it to the email mailbox configured for
          the form. Formspree states that its services are hosted on Amazon Web Services in the
          United States.
        </p>
        <p>
          The legal basis is Article 6(1)(b) GDPR where your inquiry relates to a potential contract,
          and otherwise Article 6(1)(f) GDPR (our legitimate interest in responding to inquiries).
          Formspree's retention depends on the account, its settings, and applicable legal
          obligations. Copies may also remain in the recipient's email mailbox.
        </p>
        <p>
          Formspree states that it relies on EU Standard Contractual Clauses (SCCs) for transfers
          from the EEA when acting as a processor. Formspree is currently not listed as an active
          DPF participant. Further information is available in the{" "}
          <a href="https://formspree.io/legal/privacy-policy" {...externalLinkProps}>
            Formspree Privacy Policy
          </a>
          , its{" "}
          <a href="https://formspree.io/security" {...externalLinkProps}>
            Security and Privacy information
          </a>
          {" "}and its{" "}
          <a href="https://www.dataprivacyframework.gov/participant/7240" {...externalLinkProps}>
            DPF listing
          </a>
          .
        </p>
        {usesGmail && (
          <p>
            The contact address listed here is hosted by Gmail. If Formspree forwards a submission
            to this Gmail mailbox, or you contact me there directly, Google also processes the email
            for delivery and storage. See the{" "}
            <a href="https://policies.google.com/privacy?hl=en" {...externalLinkProps}>
              Google Privacy Policy
            </a>
            {" "}and its{" "}
            <a href="https://policies.google.com/privacy/frameworks?hl=en" {...externalLinkProps}>
              information on international data transfers
            </a>
            .
          </p>
        )}
      </section>

      <section className="space-y-3">
        <h2>4. Contact by email</h2>
        <p>
          If you contact me directly by email, I process your sender address and message to respond
          to your inquiry. The legal basis is Article 6(1)(b) GDPR for contract-related requests and
          otherwise Article 6(1)(f) GDPR. I delete correspondence when it is no longer needed to
          handle the inquiry, unless statutory retention obligations apply.
        </p>
      </section>

      <section className="space-y-3">
        <h2>5. Theme preference in local storage</h2>
        <p>
          The light or dark theme selection is stored under the <code>theme</code> key in your
          browser's local storage (<code>localStorage</code>) so the website can remember your
          display preference. This value is not sent to my server. You can delete it in your browser's
          site-data settings.
        </p>
        <p>This website does not use its own analytics or marketing tracking.</p>
      </section>

      <section className="space-y-3">
        <h2>6. Fonts</h2>
        <p>
          The fonts are included when the website is built and are served from this website. A
          visitor's browser does not connect to Google Fonts to load them.
        </p>
      </section>

      <section className="space-y-3">
        <h2>7. External links</h2>
        <p>
          This website links to GitHub, LinkedIn, external certificate providers, and project pages.
          Your browser connects to those providers only when you follow a link. Their own privacy
          policies apply to that processing.
        </p>
      </section>

      <section className="space-y-3">
        <h2>8. Your rights</h2>
        <p>
          Subject to the statutory requirements, you have the right to access (Article 15 GDPR),
          rectify (Article 16), erase (Article 17), restrict processing (Article 18), and port your
          data (Article 20), as well as to object to processing based on Article 6(1)(f) GDPR
          (Article 21). Where processing is based on consent, you may withdraw it at any time with
          effect for the future.
        </p>
        <p>
          You may also lodge a complaint with a data protection supervisory authority, in particular
          the authority responsible for North Rhine-Westphalia, the{" "}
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
