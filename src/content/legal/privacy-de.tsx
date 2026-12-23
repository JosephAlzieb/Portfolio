import type { ImprintData } from "@/lib/env";
import { personalInfo } from "@/lib/data";

const externalLinkProps = { target: "_blank", rel: "noreferrer noopener" } as const;

export default function PrivacyDe({ imprint }: { imprint: ImprintData }) {
  const usesGmail = imprint.email.toLowerCase().endsWith("@gmail.com");

  return (
    <>
      <section className="space-y-3">
        <h2>1. Verantwortliche Stelle</h2>
        <p>Verantwortlich für die Verarbeitung personenbezogener Daten auf dieser Website ist:</p>
        <address className="not-italic">
          {personalInfo.name}
          <br />
          {imprint.street}
          <br />
          {imprint.postalCode} {imprint.city}, Deutschland
        </address>
        <p>
          E-Mail: <a href={`mailto:${imprint.email}`}>{imprint.email}</a>
        </p>
      </section>

      <section className="space-y-3">
        <h2>2. Hosting und technische Zugriffsdaten</h2>
        <p>
          Diese Website wird über Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA,
          bereitgestellt. Beim Aufruf verarbeitet Vercel technische Anfrage- und Protokolldaten,
          insbesondere IP-Adresse, Zeitpunkt, angeforderte URL, Browser- und Geräteinformationen
          sowie Referrer- und Fehlerdaten. Diese Verarbeitung ist zur Auslieferung, Stabilität und
          Sicherheit der Website erforderlich.
        </p>
        <p>
          Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse am sicheren und
          zuverlässigen Betrieb). Vercel nennt die USA als primäre Verarbeitungsregion und ist derzeit
          als aktiver Teilnehmer am EU-U.S. Data Privacy Framework (DPF) gelistet. Für weitere
          Übermittlungen setzt Vercel, soweit erforderlich, geeignete Garantien wie
          EU-Standardvertragsklauseln ein. Einzelheiten stehen in der{" "}
          <a href="https://vercel.com/legal/privacy-notice" {...externalLinkProps}>
            Datenschutzerklärung von Vercel
          </a>
          , im{" "}
          <a href="https://www.dataprivacyframework.gov/participant/6847" {...externalLinkProps}>
            DPF-Eintrag von Vercel
          </a>
          {" "}und im{" "}
          <a href="https://vercel.com/legal/dpa" {...externalLinkProps}>
            Datenschutz-Zusatz von Vercel (DPA)
          </a>
          . Vercel handelt je nach Datenkategorie als Auftragsverarbeiter oder für selbst erzeugte
          Nutzungsdaten als eigenständig Verantwortlicher. Der veröffentlichte DPA nennt Pro- und
          Enterprise-Konten als Geltungsbereich.
        </p>
      </section>

      <section className="space-y-3">
        <h2>3. Kontaktformular (Formspree)</h2>
        <p>
          Wenn Sie das Kontaktformular absenden, werden die von Ihnen eingegebenen Angaben – Name,
          E-Mail-Adresse und Nachricht – über eine verschlüsselte Verbindung an Formspree, Inc., USA,
          übermittelt. Formspree nimmt die Einsendung entgegen, speichert sie zur Bereitstellung des
          Dienstes und leitet sie an das im Formspree-Konto konfigurierte E-Mail-Postfach weiter.
          Formspree gibt an, seine Dienste in den USA auf Amazon Web Services zu betreiben.
        </p>
        <p>
          Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, soweit Ihre Anfrage auf die Anbahnung eines
          Vertrags gerichtet ist, andernfalls Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an
          der Beantwortung von Anfragen). Die Speicherdauer bei Formspree richtet sich nach dem
          verwendeten Konto, den dortigen Einstellungen und den gesetzlichen Pflichten des
          Anbieters. E-Mail-Kopien können zusätzlich im Empfängerpostfach gespeichert bleiben.
        </p>
        <p>
          Für Übermittlungen aus dem EWR in die USA nennt Formspree EU-Standardvertragsklauseln
          (SCCs) als Schutzmechanismus, wenn Formspree als Auftragsverarbeiter handelt. Formspree ist
          derzeit nicht als aktiver DPF-Teilnehmer gelistet. Weitere Informationen finden Sie in der{" "}
          <a href="https://formspree.io/legal/privacy-policy" {...externalLinkProps}>
            Datenschutzerklärung von Formspree
          </a>
          , auf der Seite{" "}
          <a href="https://formspree.io/security" {...externalLinkProps}>
            Sicherheit und Datenschutz von Formspree
          </a>
          {" "}und im{" "}
          <a href="https://www.dataprivacyframework.gov/participant/7240" {...externalLinkProps}>
            DPF-Eintrag von Formspree
          </a>
          .
        </p>
        {usesGmail && (
          <p>
            Die hier angegebene Kontaktadresse wird bei Gmail gehostet. Wenn Formspree die Nachricht
            an dieses Postfach weiterleitet oder Sie direkt dorthin schreiben, verarbeitet auch
            Google die E-Mail zur Zustellung und Speicherung. Informationen zu den Schutzmechanismen
            bei internationalen Übermittlungen finden Sie in der{" "}
            <a href="https://policies.google.com/privacy?hl=de" {...externalLinkProps}>
              Datenschutzerklärung von Google
            </a>
            {" "}und den{" "}
            <a href="https://policies.google.com/privacy/frameworks?hl=de" {...externalLinkProps}>
              Informationen zu internationalen Datentransfers
            </a>
            .
          </p>
        )}
      </section>

      <section className="space-y-3">
        <h2>4. Kontakt per E-Mail</h2>
        <p>
          Wenn Sie mich direkt per E-Mail kontaktieren, verarbeite ich Ihre Absenderadresse und den
          Inhalt Ihrer Nachricht, um Ihr Anliegen zu beantworten. Rechtsgrundlage ist Art. 6 Abs. 1
          lit. b DSGVO bei vertragsbezogenen Anfragen, ansonsten Art. 6 Abs. 1 lit. f DSGVO. Ich
          lösche die Korrespondenz, sobald sie für die Bearbeitung nicht mehr erforderlich ist,
          sofern keine gesetzlichen Aufbewahrungspflichten entgegenstehen.
        </p>
      </section>

      <section className="space-y-3">
        <h2>5. Theme-Einstellung im lokalen Speicher</h2>
        <p>
          Die Auswahl des hellen oder dunklen Designs wird unter dem Schlüssel <code>theme</code> im
          lokalen Speicher (<code>localStorage</code>) Ihres Browsers abgelegt, damit die Website Ihre
          Anzeigepräferenz beibehalten kann. Der Wert wird nicht an meinen Server übertragen. Sie
          können ihn über die Website-Daten Ihres Browsers löschen.
        </p>
        <p>Diese Website verwendet kein eigenes Analyse- oder Marketing-Tracking.</p>
      </section>

      <section className="space-y-3">
        <h2>6. Schriftarten</h2>
        <p>
          Die verwendeten Schriftarten werden beim Erstellen der Website eingebunden und von dieser
          Website ausgeliefert. Beim Besuch wird dafür keine Verbindung zu Google Fonts hergestellt.
        </p>
      </section>

      <section className="space-y-3">
        <h2>7. Externe Links</h2>
        <p>
          Diese Website enthält Links zu GitHub, LinkedIn und externen Zertifikats- bzw.
          Projektseiten. Erst wenn Sie einen solchen Link anklicken, wird Ihr Browser mit dem
          jeweiligen Anbieter verbunden. Für dessen Datenverarbeitung gilt die Datenschutzerklärung
          des jeweiligen Anbieters.
        </p>
      </section>

      <section className="space-y-3">
        <h2>8. Ihre Rechte</h2>
        <p>
          Sie haben im Rahmen der gesetzlichen Voraussetzungen das Recht auf Auskunft (Art. 15
          DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung
          (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch gegen eine Verarbeitung nach
          Art. 6 Abs. 1 lit. f DSGVO (Art. 21). Soweit eine Verarbeitung auf Ihrer Einwilligung
          beruht, können Sie diese jederzeit mit Wirkung für die Zukunft widerrufen.
        </p>
        <p>
          Außerdem können Sie sich bei einer Datenschutzaufsichtsbehörde beschweren, insbesondere
          bei der für Nordrhein-Westfalen zuständigen{" "}
          <a href="https://www.ldi.nrw.de/beschwerde" {...externalLinkProps}>
            Landesbeauftragten für Datenschutz und Informationsfreiheit NRW
          </a>
          .
        </p>
      </section>

      <p className="text-sm">Stand: Dezember 2026</p>
    </>
  );
}
