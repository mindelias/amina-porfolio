import type { Metadata } from "next";
import { Typography } from "@/components/ui/Typography";

export const metadata: Metadata = {
  title: "Terms of Service | Seflora",
  description: "Read the Terms of Service governing your access to and use of Seflora.",
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-background pt-16 md:pt-24 pb-20">
      {/* Page Header */}
      <section className="bg-muted/30 border-b border-border py-16 md:py-24 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <Typography variant="title-1" as="h1" className="mb-4 font-semibold text-foreground text-left md:text-center">
            Terms of Service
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
              These Terms of Service (&quot;Terms&quot;) govern your access to and use of <strong>Seflora</strong> (&quot;Seflora&quot;, &quot;the Service&quot;), operated by <strong>IDEA8LAB</strong>, a business registered in Nigeria (&quot;IDEA8LAB&quot;, &quot;we&quot;, &quot;us&quot;). By creating an account, connecting a social media account, or otherwise using the Service, you agree to these Terms. If you do not agree, do not use the Service.
            </Typography>
          </div>

          {/* 1. The Service */}
          <div className="space-y-4">
            <Typography variant="title-3" as="h2" className="text-foreground border-b border-border pb-2 font-semibold">
              1. The Service
            </Typography>
            <Typography variant="body" className="text-muted-foreground leading-relaxed">
              Seflora is a social media content scheduling service. It allows you to create or generate content, configure campaigns, and publish that content to social media accounts you connect, either automatically on a schedule or manually after your review and approval. Available platforms and features may change over time.
            </Typography>
          </div>

          {/* 2. Eligibility and accounts */}
          <div className="space-y-4">
            <Typography variant="title-3" as="h2" className="text-foreground border-b border-border pb-2 font-semibold">
              2. Eligibility and accounts
            </Typography>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground text-sm">
              <li>You must be at least 18 years old to use the Service.</li>
              <li>You are responsible for the accuracy of the information you provide and for maintaining the security of your account credentials.</li>
              <li>You are responsible for all activity that occurs under your account.</li>
            </ul>
          </div>

          {/* 3. Connected social media accounts */}
          <div className="space-y-4">
            <Typography variant="title-3" as="h2" className="text-foreground border-b border-border pb-2 font-semibold">
              3. Connected social media accounts
            </Typography>
            <Typography variant="body" className="text-muted-foreground leading-relaxed mb-3">
              The Service publishes content to third-party social media accounts that you explicitly connect through each platform&apos;s official authorization process. By connecting an account, you represent and warrant that:
            </Typography>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground text-sm mb-3">
              <li>you own the account, or are authorized to manage and publish to it on behalf of its owner;</li>
              <li>your use of the Service to publish to that account complies with the terms, policies, and guidelines of the relevant platform (including Meta Platform Terms and Developer Policies, and TikTok&apos;s Terms of Service and content guidelines);</li>
              <li>you grant Seflora permission to publish content to that account on your instruction, in the mode (automatic or manual) you configure.</li>
            </ul>
            <Typography variant="body" className="text-muted-foreground leading-relaxed">
              Each connected platform is a third party with its own terms. Your relationship with those platforms is governed by their terms, and we are not responsible for their acts or omissions, including changes to their APIs, access requirements, or availability.
            </Typography>
          </div>

          {/* 4. Your content */}
          <div className="space-y-4">
            <Typography variant="title-3" as="h2" className="text-foreground border-b border-border pb-2 font-semibold">
              4. Your content
            </Typography>
            <Typography variant="body" className="text-muted-foreground leading-relaxed mb-3">
              You retain ownership of the content you create, upload, or generate through the Service (&quot;Your Content&quot;). You grant IDEA8LAB a limited licence to store, process, and transmit Your Content solely to operate the Service — that is, to generate, schedule, and publish it to the accounts you connect, and to send you related notifications.
            </Typography>
            <Typography variant="body" className="text-muted-foreground leading-relaxed mb-3">
              You are solely responsible for Your Content and for ensuring you hold all rights necessary to publish it. You must not use the Service to create or publish content that:
            </Typography>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground text-sm">
              <li>infringes any intellectual property, privacy, or other right of a third party;</li>
              <li>is unlawful, defamatory, harassing, hateful, deceptive, or otherwise violates the policies of any connected platform;</li>
              <li>contains malware, spam, or attempts to manipulate platform metrics in violation of platform rules.</li>
            </ul>
          </div>

          {/* 5. Acceptable use */}
          <div className="space-y-4">
            <Typography variant="title-3" as="h2" className="text-foreground border-b border-border pb-2 font-semibold">
              5. Acceptable use
            </Typography>
            <Typography variant="body" className="text-muted-foreground leading-relaxed mb-3">
              You agree not to:
            </Typography>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground text-sm mb-3">
              <li>use the Service in any way that violates the terms or guidelines of any connected social media platform;</li>
              <li>attempt to gain unauthorized access to the Service, other users&apos; accounts, or our systems;</li>
              <li>interfere with or disrupt the integrity or performance of the Service;</li>
              <li>reverse engineer or misuse any credentials, tokens, or API access provided through the Service.</li>
            </ul>
            <Typography variant="body" className="text-muted-foreground leading-relaxed">
              We may suspend or terminate access that we reasonably believe violates these Terms or any connected platform&apos;s rules.
            </Typography>
          </div>

          {/* 6. Content generation features */}
          <div className="space-y-4">
            <Typography variant="title-3" as="h2" className="text-foreground border-b border-border pb-2 font-semibold">
              6. Content generation features
            </Typography>
            <Typography variant="body" className="text-muted-foreground leading-relaxed">
              Where the Service generates content using artificial intelligence, you are responsible for reviewing that content before it is published. Generated content may be inaccurate or unsuitable, and you remain responsible for what is published to your connected accounts, including in automatic mode, which you enable at your own discretion.
            </Typography>
          </div>

          {/* 7. Availability and changes */}
          <div className="space-y-4">
            <Typography variant="title-3" as="h2" className="text-foreground border-b border-border pb-2 font-semibold">
              7. Availability and changes
            </Typography>
            <Typography variant="body" className="text-muted-foreground leading-relaxed">
              We provide the Service on an &quot;as is&quot; and &quot;as available&quot; basis. We may modify, suspend, or discontinue any part of the Service at any time. Because the Service depends on third-party platform APIs, features may become unavailable or change due to actions of those platforms that are outside our control.
            </Typography>
          </div>

          {/* 8. Disclaimers */}
          <div className="space-y-4">
            <Typography variant="title-3" as="h2" className="text-foreground border-b border-border pb-2 font-semibold">
              8. Disclaimers
            </Typography>
            <Typography variant="body" className="text-muted-foreground leading-relaxed font-normal">
              To the maximum extent permitted by law, the Service is provided without warranties of any kind, whether express or implied, including warranties of merchantability, fitness for a particular purpose, and non-infringement. We do not warrant that the Service will be uninterrupted, error-free, or that any post will be successfully published to a connected platform.
            </Typography>
          </div>

          {/* 9. Limitation of liability */}
          <div className="space-y-4">
            <Typography variant="title-3" as="h2" className="text-foreground border-b border-border pb-2 font-semibold">
              9. Limitation of liability
            </Typography>
            <Typography variant="body" className="text-muted-foreground leading-relaxed">
              To the maximum extent permitted by law, IDEA8LAB shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or for any loss of data, revenue, or profits, arising from or related to your use of the Service — including any failure, delay, or error in publishing content to a connected platform.
            </Typography>
          </div>

          {/* 10. Termination */}
          <div className="space-y-4">
            <Typography variant="title-3" as="h2" className="text-foreground border-b border-border pb-2 font-semibold">
              10. Termination
            </Typography>
            <Typography variant="body" className="text-muted-foreground leading-relaxed mb-3">
              You may stop using the Service and delete your account at any time by contacting <strong>idea8labs@gmail.com</strong>. We may suspend or terminate your access if you violate these Terms or any connected platform&apos;s rules. On termination, the provisions that by their nature should survive — including ownership, disclaimers, and limitation of liability — will remain in effect.
            </Typography>
          </div>

          {/* 11. Changes to these Terms */}
          <div className="space-y-4">
            <Typography variant="title-3" as="h2" className="text-foreground border-b border-border pb-2 font-semibold">
              11. Changes to these Terms
            </Typography>
            <Typography variant="body" className="text-muted-foreground leading-relaxed">
              We may update these Terms from time to time. When we do, we will revise the &quot;Last updated&quot; date above. Continued use of the Service after changes take effect constitutes acceptance of the revised Terms.
            </Typography>
          </div>

          {/* 12. Governing law */}
          <div className="space-y-4">
            <Typography variant="title-3" as="h2" className="text-foreground border-b border-border pb-2 font-semibold">
              12. Governing law
            </Typography>
            <Typography variant="body" className="text-muted-foreground leading-relaxed">
              These Terms are governed by the laws of the Federal Republic of Nigeria, and any disputes are subject to the exclusive jurisdiction of the courts of Lagos State, Nigeria.
            </Typography>
          </div>

          {/* 13. Contact */}
          <div className="space-y-4">
            <Typography variant="title-3" as="h2" className="text-foreground border-b border-border pb-2 font-semibold">
              13. Contact
            </Typography>
            <Typography variant="body" className="text-muted-foreground leading-relaxed">
              For any question regarding these Terms, contact IDEA8LAB at <strong>idea8labs@gmail.com</strong>.
            </Typography>
          </div>

        </div>
      </section>
    </main>
  );
}
