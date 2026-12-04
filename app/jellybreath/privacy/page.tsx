import type { Metadata } from "next";
import { LegalLayout } from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "JellyBreath Privacy Policy",
  description: "Privacy policy for JellyBreath, an offline Apple Watch app that does not collect personal data.",
  alternates: { canonical: "/jellybreath/privacy/" },
  openGraph: {
    title: "JellyBreath Privacy Policy | LaunchPlay",
    description: "How JellyBreath protects your privacy on Apple Watch.",
    url: "/jellybreath/privacy/",
  },
};

export default function JellyBreathPrivacy() {
  return (
    <LegalLayout label="JELLYBREATH" title="JellyBreath Privacy Policy" updated="December 4, 2026">
      <p>
        This Privacy Policy explains how Crispy Cravings LLC, operating as LaunchPlay
        (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;), handles information in JellyBreath,
        our Apple Watch app (the &quot;App&quot;).
      </p>

      <h2>1. Information collected by the App</h2>
      <p>
        JellyBreath works offline and does not collect or transmit personal data to us
        or to third parties. The App does not make network requests, require an account,
        or include advertising, tracking, third-party analytics, or crash-reporting services.
      </p>

      <h2>2. Health data and HealthKit</h2>
      <p>
        JellyBreath does not access HealthKit or read, collect, or write heart rate,
        respiratory measurements, breathing records, or other health data. It does not
        request permission to access Apple Health data.
      </p>

      <h2>3. Local information and deletion</h2>
      <p>
        Any preferences the App saves remain on your device and are used only to provide
        the App&apos;s functionality. We cannot access them. You can remove the App and
        its locally stored app data by deleting JellyBreath from your Apple Watch.
        There is no JellyBreath account or server-side app data to delete.
      </p>

      <h2>4. Sharing and third-party services</h2>
      <p>
        We do not sell, rent, share, or use app data for advertising or profiling.
        The App does not integrate third-party data collection SDKs. Apple independently
        operates the App Store and watchOS; information you provide to Apple and any
        system diagnostics you choose to share with Apple are governed by
        the <a href="https://www.apple.com/legal/privacy/">Apple Privacy Policy</a>.
      </p>

      <h2>5. Contacting support</h2>
      <p>
        If you choose to email us, we receive your email address and the information
        you include in your message. We use this information only to respond to your
        inquiry and resolve support issues. Our email provider processes these messages
        to deliver and store correspondence. We retain support correspondence only as
        long as needed to handle your request or meet legal obligations. You may request
        access, correction, or deletion by contacting us at the address below. Please
        do not include sensitive health information in support messages.
      </p>

      <h2>6. Children&apos;s privacy</h2>
      <p>
        The App does not collect personal data from any user, including children.
        If you believe a child has sent personal information to us through support,
        contact us so we can review and delete it as appropriate.
      </p>

      <h2>7. Changes to this policy</h2>
      <p>
        We may update this policy when the App or our privacy practices change.
        Any revision will be published on this page with an updated date.
      </p>

      <h2>8. Contact us</h2>
      <p>
        For privacy questions or requests, contact Crispy Cravings LLC / LaunchPlay
        at <a href="mailto:crispy@launchplay.ai">crispy@launchplay.ai</a>.
      </p>
    </LegalLayout>
  );
}
