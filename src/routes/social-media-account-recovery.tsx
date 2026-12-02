import { createFileRoute, Link } from "@tanstack/react-router";
import { PublicPage } from "@/components/public/PublicSite";
import { AccountRecoveryOfferings } from "@/components/public/AccountRecoveryOfferings";
import {
  ServiceFaqSection,
  ServiceGuidesSection,
  ServiceSectionList,
  landingHead,
  serviceSchema,
  webPageSchema,
  type ServiceFaq,
  type ServiceSection,
} from "@/components/public/ServiceLanding";

const PATH = "/social-media-account-recovery";
const TITLE = "Social Media Account Recovery | Eterna Sentinel";
const DESCRIPTION =
  "Social media account recovery for enterprises (Eterna Reclaim) and annual protection for creators & public figures (Eterna Restore Membership). Contact us.";

export const Route = createFileRoute("/social-media-account-recovery")({
  head: () => landingHead({ path: PATH, title: TITLE, description: DESCRIPTION }),
  component: SocialMediaAccountRecoveryPage,
});

const sections: ServiceSection[] = [
  {
    kicker: "Eterna Reclaim",
    heading: "Enterprise Social Media Account Recovery for business-owned accounts.",
    body: [
      "Eterna Reclaim supports brands, companies and enterprise teams when business-owned social accounts face lockouts, compromises or suspensions.",
      "Before any recovery coordination begins, Eterna confirms authorized ownership and verifies who is entitled to instruct on behalf of the organization. Our team then helps organize relevant ownership and incident evidence and guides the business through the platform's official recovery process.",
    ],
    bullets: [
      "Confirm authorized business ownership and designated internal contacts",
      "Organize account history, incident context and supporting ownership records",
      "Structured guidance through the platform's official support and appeal channels",
    ],
  },
  {
    kicker: "Eterna Restore Membership",
    heading: "Annual account protection for creators, influencers, public figures and celebrities.",
    body: [
      "Eterna Restore Membership is an annual account protection offering for creators, influencers, public figures and celebrities who want proactive preparation before access is disrupted.",
      "Membership focuses on periodic account-risk reviews, alerts for warning signs we identify and specialist guidance through official recovery channels if access is lost. Contact us to discuss plans and coverage.",
    ],
    bullets: [
      "Account-risk reviews focused on access posture and common compromise risks",
      "Alerts when we identify warning signs affecting monitored public profiles",
      "Specialist guidance through official platform recovery channels if access is lost",
    ],
  },
  {
    kicker: "Governance & boundaries",
    heading: "Independent support. Platforms make the final decision.",
    body: [
      "Eterna Sentinel operates independently and is not affiliated with, endorsed by or acting on behalf of any social media platform. Only the platform can review an account and decide whether access is restored.",
      "Because platform review decisions and response times are outside Eterna's control, we never promise reinstatement or fixed deadlines. Never enter passwords, verification codes or identity documents into any public enquiry form.",
    ],
  },
];

const faqs: ServiceFaq[] = [
  {
    q: "What is the difference between Eterna Reclaim and Eterna Restore Membership?",
    a: "Eterna Reclaim is for brands, companies and enterprise teams managing business-owned social accounts affected by lockouts, compromises or suspensions. Eterna Restore Membership is an annual account protection offering for creators, influencers, public figures and celebrities, providing account-risk reviews, alerts for warning signs we identify and specialist guidance through official recovery channels if access is lost.",
  },
  {
    q: "Does Eterna guarantee account reinstatement or recovery timelines?",
    a: "No. Each social media platform runs its own review and makes the final recovery decision. Eterna Sentinel helps confirm authorized ownership, organize evidence and navigate official recovery channels, but cannot guarantee reinstatement or specific timelines.",
  },
  {
    q: "Is Eterna Sentinel affiliated with Instagram, Facebook, TikTok, YouTube, X or LinkedIn?",
    a: "No. Eterna Sentinel is an independent digital identity protection company and claims no official affiliation with any social media platform.",
  },
  {
    q: "I already lost access to my account. Should I submit a Restore Membership enquiry?",
    a: "Restore Membership enquiries are for ongoing annual protection for creators, influencers, public figures and celebrities. If you have already lost access to an account, use the separate \"Already lost access?\" recovery intake link on this page, or contact our enterprise team under Eterna Reclaim for business-owned accounts.",
  },
  {
    q: "Should I share passwords, verification codes or ID documents in the enquiry form?",
    a: "No. Never share passwords, one-time verification codes or identity documents in any public enquiry form. Our team will explain any verified steps needed after reviewing your initial enquiry.",
  },
];

const guides = [
  { label: "Impersonation Response Guide", to: "/newsroom/impersonation-response-guide" as const },
  { label: "Fake account using my name and photos", to: "/newsroom/fake-account-using-my-name-photos" as const },
  { label: "How to report an impersonation account on Instagram", to: "/newsroom/report-impersonation-account-instagram" as const },
  { label: "How to report an impersonation account on Facebook", to: "/newsroom/report-impersonation-account-facebook" as const },
];

const related = [
  { label: "Enterprise Protection", to: "/enterprise-protection" as const },
  { label: "Public Figure Protection", to: "/public-figure-protection" as const },
  { label: "Fake Account Removal", to: "/fake-account-removal" as const },
  { label: "Incident Response", to: "/incident-response" as const },
  { label: "Contact Eterna Sentinel", to: "/contact" as const },
];

function SocialMediaAccountRecoveryPage() {
  const schema = `[${webPageSchema({ path: PATH, name: TITLE, description: DESCRIPTION })},${serviceSchema({
    path: PATH,
    name: "Eterna Sentinel Social Media Account Recovery",
    serviceType: "Social media account recovery and account protection",
    description: DESCRIPTION,
  })}]`;

  return (
    <PublicPage
      eyebrow="Social Media Account Recovery"
      title="Social Media Account Recovery"
      intro="Two distinct offerings for organizations and public-facing individuals: Eterna Reclaim for enterprise social account recovery, and Eterna Restore Membership for annual account protection for creators, influencers, public figures and celebrities."
      breadcrumb={[
        { label: "Home", to: "/" },
        { label: "Solutions" },
        { label: "Social Media Account Recovery" },
      ]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />

      <section className="bg-landing-soft py-16 md:py-24" aria-labelledby="recovery-offerings-heading">
        <div className="mx-auto max-w-6xl px-6">
          <p className="landing-kicker">Choose the right path</p>
          <h2 id="recovery-offerings-heading" className="mt-4 max-w-3xl text-3xl font-medium md:text-4xl">
            Two offerings built around who owns the account.
          </h2>
          <div className="mt-10">
            <AccountRecoveryOfferings sourcePage="social-media-account-recovery" />
          </div>
        </div>
      </section>

      <ServiceSectionList sections={sections} />
      <ServiceFaqSection heading="Social media account recovery questions" faqs={faqs} />
      <ServiceGuidesSection guides={guides} />

      <section className="border-t border-landing-line bg-landing-soft py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-xl font-medium">Related Eterna Sentinel services</h2>
          <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm">
            {related.map((r) => (
              <li key={r.label}>
                <Link to={r.to} className="landing-link">
                  {r.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PublicPage>
  );
}