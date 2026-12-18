import type { Metadata } from "next";
import { LegalLayout } from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Toy Car Rush Privacy Policy",
  description: "Privacy policy for Toy Car Rush by Crispy Cravings LLC / LaunchPlay, including data use, privacy choices, and deletion requests.",
  alternates: { canonical: "/toy-car-rush/privacy/" },
  openGraph: {
    title: "Toy Car Rush Privacy Policy | LaunchPlay",
    description: "How LaunchPlay handles information when you play Toy Car Rush.",
    url: "/toy-car-rush/privacy/",
  },
};

export default function ToyCarRushPrivacy() {
  return (
    <LegalLayout label="TOY CAR RUSH" title="Toy Car Rush Privacy Policy" updated="December 18, 2026">
      <p>
        This Privacy Policy explains how Crispy Cravings LLC, operating as LaunchPlay
        (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;), handles personal information
        when you play Toy Car Rush (the &quot;Game&quot;) or contact us about the Game.
        The information processed depends on the features available in your version
        of the Game and the choices you make.
      </p>

      <h2>1. Information we process</h2>
      <ul>
        <li><strong>Information you provide:</strong> your email address, messages, and any device details or attachments you send when contacting support.</li>
        <li><strong>Game information:</strong> progress, scores, settings, and gameplay activity needed to provide the features you use. Information saved only on your device stays there unless a feature transfers it.</li>
        <li><strong>Technical information:</strong> where online services, advertising, analytics, or diagnostics are enabled, those services may process device model, operating system, app version, language, IP address, approximate location inferred from IP address, installation or advertising identifiers, session activity, ad interactions, and crash or performance logs.</li>
        <li><strong>Platform information:</strong> if you use platform sign-in or purchase features, the platform may provide a player identifier, purchase status, product identifier, or transaction receipt. Payment details are handled by the app store or payment provider under its own policy.</li>
      </ul>

      <h2>2. How we use information</h2>
      <p>
        We use applicable information to operate the Game and its features, maintain
        progress and settings, respond to support requests, diagnose technical issues,
        improve gameplay and performance, validate purchases where offered, prevent
        fraud and abuse, and meet legal obligations. Where the Game displays ads,
        advertising data may be used to deliver and measure ads, subject to applicable
        consent requirements and your privacy choices.
      </p>
      <p>
        Where a legal basis is required, processing relies on providing the service
        you request, legitimate interests in operating and improving the Game,
        compliance with law, or your consent. You may withdraw consent where applicable
        without affecting processing that occurred before withdrawal.
      </p>

      <h2>3. Sharing and third-party services</h2>
      <p>
        We may share relevant information with service providers that support the
        features you use, such as hosting, support, analytics, diagnostics, and
        advertising providers. Advertising partners may process identifiers, device
        information, approximate location, and ad interactions where advertising is
        enabled. We may also disclose information when required by law, to protect
        rights and safety, in a business transfer with appropriate safeguards, or
        at your request.
      </p>
      <p>
        We do not sell personal information for money. Certain advertising disclosures
        may be considered a sale or sharing under applicable privacy laws; you may
        request to opt out using the contact below. Google independently operates
        Google Play and processes information under the{" "}
        <a href="https://policies.google.com/privacy">Google Privacy Policy</a>.
        Where Google advertising services are used, see{" "}
        <a href="https://policies.google.com/technologies/ads">Google&apos;s advertising and privacy information</a>.
      </p>

      <h2>4. Your choices and deletion requests</h2>
      <p>
        You can manage app permissions and advertising preferences through your device
        settings and use any privacy or consent controls provided in the Game.
        Clear the Game&apos;s app data through Android settings to remove locally
        stored progress and preferences. Uninstalling does not necessarily remove
        information previously transferred to us, service providers, or device backups.
      </p>
      <p>
        To request access, correction, deletion of personal information or an associated
        account if one exists, or to exercise another applicable privacy right, email{" "}
        <a href="mailto:crispy@launchplay.ai?subject=Toy%20Car%20Rush%20Privacy%20Request">crispy@launchplay.ai</a>{" "}
        with the subject &quot;Toy Car Rush Privacy Request.&quot; Include the right you
        wish to exercise, your country or state, and a player or installation identifier
        if available. Do not send passwords or payment-card details. We may verify your
        identity before responding and may retain information required for legal,
        security, or dispute-resolution purposes, explaining any applicable exception.
      </p>
      <p>
        Depending on your location, you may also have rights to a portable copy of
        information, restrict or object to processing, withdraw consent, opt out of
        targeted advertising, appeal a decision, or complain to a data protection
        authority. We do not discriminate against you for exercising these rights.
      </p>

      <h2>5. Retention and security</h2>
      <p>
        We retain personal information only as long as reasonably necessary to provide
        the relevant service, resolve support issues, comply with legal obligations,
        prevent abuse, and resolve disputes. Retention depends on the information and
        purpose; information no longer needed is deleted or de-identified. We use
        reasonable technical and organizational safeguards, but no storage or
        transmission method can guarantee absolute security.
      </p>

      <h2>6. International processing</h2>
      <p>
        We and our service providers may process information outside your country,
        including in the United States. Where required, we use appropriate safeguards
        for international transfers. Applicable privacy laws may differ by country.
      </p>

      <h2>7. Children&apos;s privacy</h2>
      <p>
        We do not knowingly collect personal information from children under 13,
        or the applicable age in their location, without any legally required parental
        consent. If you believe a child has provided personal information, contact us
        at the email below and identify Toy Car Rush so we can investigate and delete
        information where required. Parents and guardians may contact us to request
        access to or deletion of their child&apos;s information.
      </p>

      <h2>8. Changes to this policy</h2>
      <p>
        We may update this policy when the Game or our information practices change.
        Revisions will appear on this page with an updated date. We will provide
        additional notice or request consent where required.
      </p>

      <h2>9. Contact us</h2>
      <p>
        For privacy questions and requests concerning Toy Car Rush, contact
        Crispy Cravings LLC / LaunchPlay at{" "}
        <a href="mailto:crispy@launchplay.ai">crispy@launchplay.ai</a>, or write to
        318 Cambridge Ave, Palo Alto, CA 94306, United States.
      </p>
    </LegalLayout>
  );
}
