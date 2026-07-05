import type { Metadata } from "next";
import { Typography } from "@/components/ui/Typography";

export const metadata: Metadata = {
  title: "Privacy Policy | Seflora",
  description: "Learn how Seflora collects, uses, stores, and shares your data.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background pt-16 md:pt-24 pb-20">
      {/* Page Header */}
      <section className="bg-muted/30 border-b border-border py-16 md:py-24 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <Typography variant="title-1" as="h1" className="mb-4 font-semibold text-foreground text-left md:text-center">
            Privacy Policy
          </Typography>
          <Typography variant="subtitle" className="text-muted-foreground text-left md:text-center">
            Last updated: 5 July 2026
          </Typography>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-4xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="prose max-w-none space-y-10">
          
          {/* Intro paragraph */}
          <div className="space-y-4">
            <Typography variant="body" className="text-muted-foreground leading-relaxed">
              This Privacy Policy explains how <strong>Seflora</strong> (&quot;Seflora&quot;, &quot;the Service&quot;, &quot;we&quot;, &quot;us&quot;) collects, uses, stores, and shares information. Seflora is operated by <strong>IDEA8LAB</strong>, a business registered in Nigeria (&quot;IDEA8LAB&quot;, the entity legally responsible for the Service). By creating an account or connecting a social media account to Seflora, you agree to the practices described here.
            </Typography>
            <Typography variant="body" className="text-muted-foreground leading-relaxed">
              If you do not agree with this Policy, do not use the Service or connect your accounts.
            </Typography>
          </div>

          {/* 1. Who we are */}
          <div className="space-y-4">
            <Typography variant="title-3" as="h2" className="text-foreground border-b border-border pb-2 font-semibold">
              1. Who we are and how to contact us
            </Typography>
            <Typography variant="body" className="text-muted-foreground leading-relaxed">
              Seflora is a social media content scheduling service operated by IDEA8LAB. For any privacy request — including access, correction, or deletion of your data — contact us at <strong>idea8labs@gmail.com</strong>.
            </Typography>
          </div>

          {/* 2. Information we collect */}
          <div className="space-y-4">
            <Typography variant="title-3" as="h2" className="text-foreground border-b border-border pb-2 font-semibold">
              2. Information we collect
            </Typography>

            <div className="space-y-4 pl-0 md:pl-4">
              {/* 2.1 */}
              <div>
                <Typography variant="body-large" as="h3" className="font-semibold text-foreground mb-1">
                  2.1 Account information
                </Typography>
                <Typography variant="body" className="text-muted-foreground leading-relaxed">
                  When you register, we collect the information needed to create and secure your account, which may include your name, email address, and authentication credentials managed by our authentication provider.
                </Typography>
              </div>

              {/* 2.2 */}
              <div className="pt-2">
                <Typography variant="body-large" as="h3" className="font-semibold text-foreground mb-1">
                  2.2 Connected social media accounts and access tokens
                </Typography>
                <Typography variant="body" className="text-muted-foreground leading-relaxed mb-3">
                  When you connect a social media account (for example Facebook, Instagram, or TikTok), the relevant platform grants Seflora an OAuth <strong>access token</strong> and, where applicable, a <strong>refresh token</strong>. We store:
                </Typography>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground text-sm mb-3">
                  <li>the OAuth access and refresh tokens issued by the platform;</li>
                  <li>platform account identifiers returned during authorization (for example a TikTok <code className="bg-muted px-1.5 py-0.5 rounded text-foreground text-xs">open_id</code>, a Facebook Page ID, or an Instagram Business account ID);</li>
                  <li>the scopes (permissions) you granted;</li>
                  <li>basic profile information the platform returns, such as your username or display name.</li>
                </ul>
                <Typography variant="body" className="text-muted-foreground leading-relaxed mb-3">
                  These tokens exist for one purpose: to publish content to your connected accounts on your instruction, and to display the connection status back to you. We do not use them to read, collect, or store data from your accounts beyond what is required to operate the Service and to satisfy each platform&apos;s own requirements (for example, TikTok requires us to retrieve your current account posting settings immediately before a post so that the correct privacy option is applied).
                </Typography>
                <Typography variant="body" className="text-muted-foreground leading-relaxed font-medium">
                  Access and refresh tokens are stored <strong>encrypted at rest</strong>. They are never exposed to your browser or to any client-side code.
                </Typography>
              </div>

              {/* 2.3 */}
              <div className="pt-2">
                <Typography variant="body-large" as="h3" className="font-semibold text-foreground mb-1">
                  2.3 Content and campaign data
                </Typography>
                <Typography variant="body" className="text-muted-foreground leading-relaxed">
                  We store the content you create or generate through the Service (post text, captions, images, and any media), together with your campaign configuration such as schedule, posting frequency, target platforms, and whether a campaign uses automatic or manual (review-based) publishing.
                </Typography>
              </div>

              {/* 2.4 */}
              <div className="pt-2">
                <Typography variant="body-large" as="h3" className="font-semibold text-foreground mb-1">
                  2.4 Technical and usage data
                </Typography>
                <Typography variant="body" className="text-muted-foreground leading-relaxed">
                  We may collect standard technical data such as log records, timestamps, and error information generated when the Service operates, for the purposes of security, debugging, and reliability.
                </Typography>
              </div>
            </div>
          </div>

          {/* 3. How we use information */}
          <div className="space-y-4">
            <Typography variant="title-3" as="h2" className="text-foreground border-b border-border pb-2 font-semibold">
              3. How we use information
            </Typography>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground text-sm">
              <li>To operate the Service: generating, scheduling, and publishing content to the social media accounts you connect, in either automatic or manual mode as you configure.</li>
              <li>To authenticate you and secure your account.</li>
              <li>To send you transactional notifications you have enabled, such as &quot;post ready for review&quot;, &quot;post published&quot;, or &quot;publishing failed&quot; emails.</li>
              <li>To maintain, debug, and improve the reliability and security of the Service.</li>
              <li>To comply with the terms and technical requirements of the social media platforms you connect.</li>
            </ul>
            <Typography variant="body" className="text-muted-foreground leading-relaxed">
              We do <strong>not</strong> sell your personal information, and we do not use your connected-account tokens for advertising or for any purpose other than operating the Service as described.
            </Typography>
          </div>

          {/* 4. How we share information */}
          <div className="space-y-4">
            <Typography variant="title-3" as="h2" className="text-foreground border-b border-border pb-2 font-semibold">
              4. How we share information
            </Typography>
            <Typography variant="body" className="text-muted-foreground leading-relaxed">
              We share information only as necessary to operate the Service. Recipients include, but are not limited to, the following categories:
            </Typography>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground text-sm">
              <li><strong>Social media platforms you connect</strong> — including Meta (Facebook and Instagram) and TikTok. When you publish or schedule a post, the content and associated metadata are transmitted to the relevant platform through its official API. Your use of each connected platform is also governed by that platform&apos;s own terms and privacy policy.</li>
              <li><strong>Hosting, database, and storage providers</strong> — we use third-party infrastructure providers to host the Service and store data, including our database, authentication, and file storage provider.</li>
              <li><strong>AI content-generation providers</strong> — where you use content-generation features, the prompts and related inputs are processed by a third-party AI provider (including Google&apos;s Gemini models) to produce the requested content.</li>
              <li><strong>Email delivery providers</strong> — transactional notification emails are sent through a third-party email delivery provider.</li>
              <li><strong>Legal and safety</strong> — where required by law, legal process, or to protect the rights, safety, and security of users, the public, or IDEA8LAB.</li>
            </ul>
            <Typography variant="body" className="text-muted-foreground leading-relaxed font-normal">
              We may update the specific providers within these categories over time. Material changes will be reflected by updating this Policy and its &quot;Last updated&quot; date.
            </Typography>
          </div>

          {/* 5. Data retention */}
          <div className="space-y-4">
            <Typography variant="title-3" as="h2" className="text-foreground border-b border-border pb-2 font-semibold">
              5. Data retention
            </Typography>
            <Typography variant="body" className="text-muted-foreground leading-relaxed">
              We retain your account information, connected-account tokens, and content for as long as your account is active or as needed to provide the Service. When you disconnect a social media account or delete your Seflora account, the associated tokens and connection data are deleted as described in Section 6. We may retain limited records where required for legal, security, or audit purposes.
            </Typography>
          </div>

          {/* 6. Your rights */}
          <div className="space-y-4">
            <Typography variant="title-3" as="h2" className="text-foreground border-b border-border pb-2 font-semibold">
              6. Your rights: disconnecting accounts and deleting data
            </Typography>
            <Typography variant="body" className="text-muted-foreground leading-relaxed">
              You control your connected accounts and your data:
            </Typography>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground text-sm">
              <li><strong>Disconnect a social account:</strong> You can disconnect any connected social media account from within the Service at any time. On disconnection, we delete the stored OAuth access and refresh tokens for that account. You may additionally revoke Seflora&apos;s access directly in the settings of the relevant platform (for example, in your Facebook or TikTok app-permissions settings).</li>
              <li><strong>Delete your account and data:</strong> You may request deletion of your Seflora account and associated personal data at any time by contacting <strong>idea8labs@gmail.com</strong>. On verified request, we delete your account information, stored tokens, and content, subject to any limited records we are required to retain by law.</li>
              <li><strong>Access and correction:</strong> You may request a copy of the personal data we hold about you, or ask us to correct inaccurate data, by contacting the address above.</li>
            </ul>
            <Typography variant="body" className="text-muted-foreground leading-relaxed">
              Disconnecting an account or deleting your data does not remove content that was already published to a social media platform before deletion; such content is controlled by that platform and by you through your account there.
            </Typography>
          </div>

          {/* 7. Security */}
          <div className="space-y-4">
            <Typography variant="title-3" as="h2" className="text-foreground border-b border-border pb-2 font-semibold">
              7. Security
            </Typography>
            <Typography variant="body" className="text-muted-foreground leading-relaxed">
              We apply technical and organizational measures to protect your data, including encryption of OAuth tokens at rest and server-side-only handling of all credentials and secrets. No method of transmission or storage is completely secure, and we cannot guarantee absolute security.
            </Typography>
          </div>

          {/* 8. Children */}
          <div className="space-y-4">
            <Typography variant="title-3" as="h2" className="text-foreground border-b border-border pb-2 font-semibold">
              8. Children
            </Typography>
            <Typography variant="body" className="text-muted-foreground leading-relaxed">
              The Service is not directed to individuals under the age of 18, and we do not knowingly collect personal information from them. If you believe a minor has provided us with personal information, contact us so we can delete it.
            </Typography>
          </div>

          {/* 9. International users */}
          <div className="space-y-4">
            <Typography variant="title-3" as="h2" className="text-foreground border-b border-border pb-2 font-semibold">
              9. International users
            </Typography>
            <Typography variant="body" className="text-muted-foreground leading-relaxed">
              The Service is operated from Nigeria. If you access the Service from another jurisdiction, you understand that your information may be processed in Nigeria and in the locations where our infrastructure providers operate.
            </Typography>
          </div>

          {/* 10. Changes to this Policy */}
          <div className="space-y-4">
            <Typography variant="title-3" as="h2" className="text-foreground border-b border-border pb-2 font-semibold">
              10. Changes to this Policy
            </Typography>
            <Typography variant="body" className="text-muted-foreground leading-relaxed">
              We may update this Policy from time to time. When we do, we will revise the &quot;Last updated&quot; date at the top of this page. Continued use of the Service after changes take effect constitutes acceptance of the revised Policy.
            </Typography>
          </div>

          {/* 11. Governing law */}
          <div className="space-y-4">
            <Typography variant="title-3" as="h2" className="text-foreground border-b border-border pb-2 font-semibold">
              11. Governing law
            </Typography>
            <Typography variant="body" className="text-muted-foreground leading-relaxed">
              This Policy is governed by the laws of the Federal Republic of Nigeria, and any disputes are subject to the jurisdiction of the courts of Lagos State, Nigeria.
            </Typography>
          </div>

          {/* 12. Contact */}
          <div className="space-y-4">
            <Typography variant="title-3" as="h2" className="text-foreground border-b border-border pb-2 font-semibold">
              12. Contact
            </Typography>
            <Typography variant="body" className="text-muted-foreground leading-relaxed">
              For any question or request regarding this Policy or your data, contact IDEA8LAB at <strong>idea8labs@gmail.com</strong>.
            </Typography>
          </div>

        </div>
      </section>
    </main>
  );
}
