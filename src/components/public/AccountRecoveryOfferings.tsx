import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Building2, Check, ShieldCheck } from "lucide-react";
import { EnquiryButton } from "@/components/public/enquiry/enquiry-modal-context";

export const RESTORE_PORTAL_URL = "https://restore.protectbyeterna.com/";

const RECLAIM_POINTS = [
  "Support for account lockouts, compromises and suspensions on business-owned social accounts",
  "Confirm authorized ownership and verify who is entitled to instruct on behalf of the business",
  "Organize evidence and help your team navigate the platform's official recovery process",
] as const;

const RESTORE_POINTS = [
  "Ongoing account-risk reviews tailored to creators, influencers, public figures and celebrities",
  "Alerts for warning signs we identify across your public social presence",
  "Specialist guidance through official platform recovery channels if access is lost",
] as const;

export function AccountRecoveryOfferings({
  sourcePage,
  showPageLink = false,
  cardHeadingTag = "h3",
}: {
  sourcePage: string;
  showPageLink?: boolean;
  cardHeadingTag?: "h3" | "h4";
}) {
  const CardHeading = cardHeadingTag;
  return (
    <div className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-2">
        <article
          aria-labelledby="offering-eterna-reclaim"
          className="flex min-w-0 flex-col justify-between rounded-md border border-landing-line bg-landing p-6 md:p-8"
        >
          <div>
            <div className="flex items-center justify-between gap-4">
              <Building2 className="size-5 text-landing-accent" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-landing-muted">
                Enterprise recovery
              </span>
            </div>
            <CardHeading id="offering-eterna-reclaim" className="mt-7 text-2xl font-medium text-landing-ink">
              Eterna Reclaim
            </CardHeading>
            <p className="mt-1.5 text-sm font-medium text-landing-ink">
              Enterprise Social Media Account Recovery
            </p>
            <p className="mt-4 text-sm leading-6 text-landing-muted">
              Built for brands, companies and enterprise teams managing business-owned social
              accounts. When an account faces a lockout, compromise or suspension, Eterna helps
              confirm authorized ownership, organize supporting evidence and navigate the
              platform&apos;s official recovery process.
            </p>
            <ul className="mt-6 space-y-2.5 border-t border-landing-line pt-5">
              {RECLAIM_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-xs leading-5 text-landing-muted">
                  <Check className="mt-0.5 size-3.5 shrink-0 text-landing-accent" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-8 border-t border-landing-line pt-6">
            <EnquiryButton
              size="lg"
              className="landing-accent-fill h-auto min-h-11 w-full whitespace-normal px-5 py-3 text-center text-landing-accent-foreground sm:w-auto sm:px-6"
              prefill={{
                sourcePage,
                sourceCta: "Talk to our enterprise team",
                department: "general",
              }}
            >
              Talk to our enterprise team <ArrowRight aria-hidden="true" />
            </EnquiryButton>
          </div>
        </article>

        <article
          aria-labelledby="offering-eterna-restore"
          className="flex min-w-0 flex-col justify-between rounded-md border border-landing-line bg-landing p-6 md:p-8"
        >
          <div>
            <div className="flex items-center justify-between gap-4">
              <ShieldCheck className="size-5 text-landing-accent" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-landing-muted">
                Annual protection
              </span>
            </div>
            <CardHeading id="offering-eterna-restore" className="mt-7 text-2xl font-medium text-landing-ink">
              Eterna Restore Membership
            </CardHeading>
            <p className="mt-1.5 text-sm font-medium text-landing-ink">
              Annual Account Protection for Creators &amp; Public Figures
            </p>
            <p className="mt-4 text-sm leading-6 text-landing-muted">
              Designed for creators, influencers, public figures and celebrities who want proactive
              protection before an incident occurs. Membership includes account-risk reviews, alerts
              for warning signs we identify and specialist guidance through official recovery
              channels if access is lost.
            </p>
            <ul className="mt-6 space-y-2.5 border-t border-landing-line pt-5">
              {RESTORE_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-xs leading-5 text-landing-muted">
                  <Check className="mt-0.5 size-3.5 shrink-0 text-landing-accent" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs text-landing-muted">
              <span className="font-semibold text-landing-ink">Plans:</span> Contact us
            </p>
          </div>
          <div className="mt-6 space-y-4 border-t border-landing-line pt-6">
            <EnquiryButton
              size="lg"
              variant="outline"
              className="h-auto min-h-11 w-full whitespace-normal border-landing-line bg-landing px-5 py-3 text-center text-landing-ink hover:bg-landing-soft sm:w-auto sm:px-6"
              prefill={{
                sourcePage,
                sourceCta: "Enquire about Restore Membership",
                department: "general",
              }}
            >
              Enquire about Restore Membership <ArrowRight aria-hidden="true" />
            </EnquiryButton>
            <div className="rounded-md border border-landing-line bg-landing-soft px-4 py-3 text-xs leading-5 text-landing-muted">
              <p className="font-semibold text-landing-ink">
                Already lost access to an account?
              </p>
              <p className="mt-1">
                Membership enquiries are for annual protection. If an account is already locked,
                compromised or suspended, you can start a separate recovery intake.
              </p>
              <a
                href={RESTORE_PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Already lost access? Open the Eterna Restore recovery intake in a new tab"
                className="landing-link mt-2 inline-flex items-center gap-1 font-semibold text-landing-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-accent/40"
              >
                Open recovery intake <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>
      </div>

      <div className="flex flex-col gap-4 border-t border-landing-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-3xl text-xs leading-5 text-landing-muted">
          Each social platform makes the final decision on account review and reinstatement. Eterna
          Sentinel is independent and is not affiliated with any social media platform, and does not
          guarantee recovery outcomes or timelines. Please do not share passwords, verification
          codes or identity documents in any public enquiry form.
        </p>
        {showPageLink ? (
          <Link
            to="/social-media-account-recovery"
            className="landing-link inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-landing-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-accent/40"
          >
            Explore Social Media Account Recovery <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        ) : null}
      </div>
    </div>
  );
}