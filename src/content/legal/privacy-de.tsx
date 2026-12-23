import type { ImprintData } from "@/lib/env";
import { personalInfo } from "@/lib/data";

const externalLinkProps = { target: "_blank", rel: "noreferrer noopener" } as const;

export default function PrivacyDe({ imprint }: { imprint: ImprintData }) {
  return (
    <>
      <section className="space-y-3">
        <h2>1. Verantwortlicher</h2>
        <address className="not-italic">
          {personalInfo.name}
          <br />
          {imprint.street}, {imprint.postalCode} {imprint.city}, Deutschland
          <br />
          E-Mail: <a href={`mailto:${imprint.email}`}>{imprint.email}</a>
        </address>
      </section>

      <section className="space-y-3">
        <h2>2. Hosting</h2>
        <p>
          Die Website wird von Vercel Inc. (440 N Barranca Ave #4133, Covina, CA 91723, USA)
          bereitgestellt. Bei jedem Aufruf verarbeitet Vercel technisch notwendige Daten wie
          IP-Adresse, Zeitpunkt, aufgerufene Seite und Browserinformationen, um die Website
          auszuliefern und abzusichern (Art. 6 Abs. 1 lit. f DSGVO). Die Daten werden nur so lange
          gespeichert, wie es dafür erforderlich ist. Vercel verarbeitet Daten in den USA und ist
          nach dem EU-U.S. Data Privacy Framework zertifiziert.{" "}
          <a href="https://vercel.com/legal/privacy-notice" {...externalLinkProps}>
            Datenschutzhinweise von Vercel
          </a>
        </p>
      </section>

      <section className="space-y-3">
        <h2>3. Kontaktaufnahme</h2>
        <p>
          Wenn Sie mir über das Kontaktformular oder per E-Mail schreiben, verarbeite ich Ihren
          Namen, Ihre E-Mail-Adresse und Ihre Nachricht, um Ihre Anfrage zu beantworten (Art. 6
          Abs. 1 lit. b DSGVO bei Anfragen zu einem möglichen Auftrag, sonst lit. f). Ich lösche die
          Daten, sobald die Anfrage erledigt ist und keine gesetzlichen Aufbewahrungspflichten
          bestehen.
        </p>
        <p>
          Das Formular wird über Formspree, Inc. (USA) versendet, das die Nachricht an mein Postfach
          weiterleitet. Für die Übermittlung in die USA nutzt Formspree
          EU-Standardvertragsklauseln. Mein Postfach wird bei Google (Gmail) geführt; Google
          verarbeitet die Nachricht daher ebenfalls.{" "}
          <a href="https://formspree.io/legal/privacy-policy" {...externalLinkProps}>
            Datenschutzerklärung von Formspree
          </a>
          {" · "}
          <a href="https://policies.google.com/privacy?hl=de" {...externalLinkProps}>
            Datenschutzerklärung von Google
          </a>
        </p>
      </section>

      <section className="space-y-3">
        <h2>4. Speicherung im Browser</h2>
        <p>
          Wenn Sie zwischen hellem und dunklem Design wechseln, wird Ihre Wahl unter dem Schlüssel{" "}
          <code>theme</code> im <code>localStorage</code> Ihres Browsers gespeichert (§ 25 Abs. 2
          Nr. 2 TDDDG). Der Wert verlässt Ihr Gerät nicht. Diese Website setzt keine Cookies und
          verwendet kein Tracking.
        </p>
      </section>

      <section className="space-y-3">
        <h2>5. Ihre Rechte</h2>
        <p>
          Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung,
          Datenübertragbarkeit sowie Widerspruch gegen Verarbeitungen auf Grundlage von Art. 6 Abs. 1
          lit. f DSGVO (Art. 15–21 DSGVO). Wenden Sie sich dafür an die oben genannte E-Mail-Adresse.
          Außerdem können Sie sich bei einer Datenschutzaufsichtsbehörde beschweren, zum Beispiel bei
          der{" "}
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
