import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Neon Hive: Planet Devourer Privacy Policy",
  description: "Privacy policy for Neon Hive: Planet Devourer, including Google AdMob advertising, in-app purchases, and data deletion requests.",
  alternates: { canonical: "/neon-hive/privacy/" },
  openGraph: {
    title: "Neon Hive: Planet Devourer Privacy Policy | LaunchPlay",
    description: "How LaunchPlay handles information when you play Neon Hive: Planet Devourer.",
    url: "/neon-hive/privacy/",
  },
};

export default function NeonHivePrivacy() {
  return (
    <LegalLayout label="NEON HIVE: PLANET DEVOURER" title="Neon Hive: Planet Devourer Privacy Policy" updated="December 23, 2026">
      <p>
        Crispy Cravings LLC, operating as LaunchPlay (&quot;we,&quot; &quot;us,&quot;
        or &quot;our&quot;), provides Neon Hive: Planet Devourer (the &quot;Game&quot;).
        This policy explains how information is handled when you play the Game,
        view rewarded advertisements, make in-app purchases, or contact support.
      </p>

      <h2>1. Information we process</h2>
      <p>
        The Game is a single-player idle mining and evolution game and does not
        require you to create a player account or provide your name or email to
        play. Progress, upgrades, settings, and offline earnings are stored on your
        device. Third-party advertising and purchase services process information
        as described below, even though the core gameplay can be played offline.
      </p>
      <ul>
        <li><strong>Advertising and technical information:</strong> Google AdMob may collect and share IP addresses, approximate location inferred from IP addresses, advertising and app identifiers, device information, app and ad interactions, and diagnostics such as crash and performance information.</li>
        <li><strong>Purchase information:</strong> Google Play Billing, integrated through Unity In-App Purchasing, processes purchases. Product identifiers, purchase history, transaction receipts or purchase tokens, and purchase status may be processed to deliver or restore purchased items and prevent fraud. Payment-card details are handled by the store or payment provider and are not provided to us.</li>
        <li><strong>Support information:</strong> if you email us, we receive your email address, message, and any device details or attachments you choose to send.</li>
      </ul>

      <h2>2. How information is used</h2>
      <p>
        Information is used to provide gameplay and purchased items, maintain
        progress and settings, deliver and measure advertisements, analyze ad and
        SDK performance, diagnose errors, prevent fraud, respond to support
        requests, and meet legal obligations. Where a legal basis is required,
        processing relies on providing the service you request, legitimate
        interests in operating and protecting the Game, compliance with law,
        or consent where required. You may withdraw consent where applicable.
      </p>

      <h2>3. Rewarded advertising and third-party services</h2>
      <p>
        The Game uses Google AdMob to offer rewarded video advertisements.
        Google may process the advertising and technical information above for
        advertising, measurement, analytics, and fraud prevention. Advertising
        personalization depends on applicable consent requirements, age-related
        restrictions, and your privacy settings. Choosing not to watch an optional
        rewarded advertisement means its associated reward is not granted.
      </p>
      <p>
        Purchases use Google Play Billing through Unity In-App Purchasing.
        These services handle information under their own policies. Read the{" "}
        <a href="https://policies.google.com/privacy">Google Privacy Policy</a>,{" "}
        <a href="https://policies.google.com/technologies/ads">Google advertising and privacy information</a>, and{" "}
        <a href="https://unity.com/legal/game-player-and-app-user-privacy-policy">Unity Game Player and App User Privacy Policy</a>.
      </p>
      <p>
        We may disclose relevant information to providers supporting these services,
        to comply with law, protect rights and safety, or in a business transfer
        with appropriate safeguards. We do not sell personal information for money.
        Advertising disclosures may qualify as a sale or sharing under some laws;
        you may exercise applicable opt-out rights through the choices below.
      </p>

      <h2>4. Your choices and deletion requests</h2>
      <p>
        Use any privacy or consent controls available in the Game and your Android
        device settings to manage advertising preferences, reset or delete your
        advertising ID, and manage permissions. You can clear the Game&apos;s app
        data in Android settings to delete locally stored progress and preferences.
        Clearing data or uninstalling may cause permanent loss of local progress
        and does not delete purchase records held by Google or data already
        processed by third-party services or retained in device backups.
      </p>
      <p>
        To request access, correction, deletion, a portable copy, restriction of
        processing, or to object to processing or exercise an advertising opt-out
        right where applicable, email{" "}
        <a href="mailto:crispy@launchplay.ai?subject=Neon%20Hive%20Privacy%20Request">crispy@launchplay.ai</a>{" "}
        with the subject &quot;Neon Hive Privacy Request.&quot; Identify the Game,
        your request, country or state, and an installation or transaction
        identifier if relevant and available. Do not send passwords or card details.
        We may verify your identity and explain any retention required by law or
        for security or dispute resolution. Requests about data independently
        controlled by Google or Unity can also be directed to those providers.
        You may complain to your local data protection authority or appeal a
        decision where applicable. We do not discriminate for exercising rights.
      </p>

      <h2>5. Retention, security, and international processing</h2>
      <p>
        We retain support correspondence and any purchase-related records we hold
        only as long as needed to provide services, resolve issues, prevent fraud,
        and meet legal obligations. Information no longer needed is deleted or
        de-identified. Third-party providers apply their own retention policies.
        We use reasonable safeguards; no storage or transmission is completely
        secure. Google&apos;s Mobile Ads SDK encrypts transmitted data using TLS.
        Providers may process information outside your country, including in the
        United States, subject to safeguards required by applicable law.
      </p>

      <h2>6. Children&apos;s privacy</h2>
      <p>
        We do not knowingly collect personal information from children under 13,
        or the applicable age in their location, without legally required parental
        consent. If you believe a child has provided personal information, contact
        us and identify the Game so we can investigate and delete information
        where required. Parents and guardians may request access to or deletion
        of their child&apos;s information.
      </p>

      <h2>7. Changes to this policy</h2>
      <p>
        Updates will appear on this page with a revised date. We will provide
        additional notice or request consent where required when our practices change.
      </p>

      <h2>8. Contact us</h2>
      <p>
        For privacy questions, contact Crispy Cravings LLC / LaunchPlay at{" "}
        <a href="mailto:crispy@launchplay.ai">crispy@launchplay.ai</a>,
        or write to 318 Cambridge Ave, Palo Alto, CA 94306, United States.
        For gameplay assistance, visit{" "}
        <Link href="/games/neon-hive-planet-devourer/support/">Neon Hive player support</Link>.
      </p>
    </LegalLayout>
  );
}
