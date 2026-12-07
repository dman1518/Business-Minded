import { CURRENT_PRIVACY_POLICY_VERSION } from "@/domain/policies/PrivacyPolicy";

export const metadata = {
  title: "Privacy Policy — Business Minded",
};

/**
 * Privacy notice covering the free Business Health Check and the paid
 * Business Clarity Session. Copy approved by the product owner on
 * 2026-12-06 (drafted with AI assistance, QC-reviewed, and matched to
 * the owner's rulings: IRS-aligned retention, hello@bebusinessminded.com
 * as the published contact, Teams/Meet/Zoom as session platforms, no
 * analytics enabled). Bump CURRENT_PRIVACY_POLICY_VERSION whenever this
 * copy materially changes — that version tag is stored with every
 * lead's consent record.
 */
export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col gap-6 px-4 py-10 sm:px-6 sm:py-16">
      <div>
        <h1 className="text-2xl font-semibold">Privacy Policy</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Policy version {CURRENT_PRIVACY_POLICY_VERSION} · Last updated: December 2026
        </p>
      </div>

      <section className="flex flex-col gap-3 text-sm leading-relaxed text-muted-foreground">
        <p>
          Business Minded (&ldquo;we,&rdquo; &ldquo;us&rdquo;) offers the free Business Health
          Check assessment and the paid Business Clarity Session at bebusinessminded.com. This
          page explains what we collect across both, why we collect it, who we share it with,
          and the choices you have.
        </p>

        <h2 className="text-base font-medium text-foreground">What we collect</h2>

        <h3 className="text-sm font-medium text-foreground">
          The Business Health Check (free assessment)
        </h3>
        <p>
          When you take the Health Check, we store your answers to the 10 questions and the
          resulting Business Minded Score so we can show you your results.
        </p>
        <p>
          Before you start, you can optionally tell us your industry, company size, and revenue
          range. These three fields never affect your score — we use them only to understand
          who is using the tool.
        </p>
        <p>
          If you choose to request your full report, we additionally collect your first name
          and email address (both required), and your company name and website (both optional),
          along with the three consent choices described below.
        </p>
        <p>
          The assessment requires no account and is anonymous until you request a report. We
          show your results in your browser and may offer a downloadable report. We do not
          email this report unless you ask us to.
        </p>
        <p>
          Your results page is reachable by anyone who has the exact link. It is not protected
          by a password or account login. We don&apos;t publish or index the link anywhere, and
          its id isn&apos;t sequential or easily guessable — but if you share your link with
          someone else, they&apos;ll be able to view your results.
        </p>

        <h3 className="text-sm font-medium text-foreground">
          The Business Clarity Session (paid)
        </h3>
        <p>
          If you purchase a Clarity Session, after your payment is confirmed we ask you to
          complete a short pre-session intake so we arrive prepared. That intake collects:
        </p>
        <ul className="list-disc pl-5">
          <li>What your business does</li>
          <li>Who your primary customer is</li>
          <li>Your approximate annual revenue</li>
          <li>Your team size</li>
          <li>Your most urgent problem</li>
          <li>What outcome you want in the next 90 days</li>
          <li>What you&apos;ve already tried</li>
          <li>What metrics you currently track</li>
          <li>What&apos;s blocking you from implementing changes</li>
          <li>Whether you need approval from anyone else to act</li>
          <li>Whether you&apos;re the owner or primary decision-maker</li>
          <li>Whether you&apos;re ready to act within 30 days</li>
          <li>Anyone else joining the session (optional)</li>
        </ul>
        <p>
          If you provide names or emails of other attendees, please make sure you have their
          permission to share their details with us. We use that information only to schedule
          and conduct the session.
        </p>
        <p>
          During the founding period, we also ask you to confirm &ldquo;My business operates in
          Florida,&rdquo; since the founding price is currently limited to Florida businesses.
          Submitting the intake form requires you to confirm a consent statement that the
          details are accurate and will be used to prepare for your session.
        </p>

        <h3 className="text-sm font-medium text-foreground">Purchase information</h3>
        <p>
          When you buy a Clarity Session, we store your name, email, and purchase record
          (amount, date, and status — e.g., paid, scheduled, delivered). Payment itself is
          handled by Stripe: your card details go directly to Stripe and are never sent to or
          stored by our app.
        </p>

        <h3 className="text-sm font-medium text-foreground">Technical information</h3>
        <p>
          We don&apos;t run analytics or advertising cookies on bebusinessminded.com, and we
          don&apos;t use advertising trackers on our site. Stripe&apos;s hosted checkout may
          set its own cookies when you&apos;re redirected there to pay; see{" "}
          <a className="underline" href="https://stripe.com/privacy">
            Stripe&apos;s Privacy Policy
          </a>{" "}
          for details.
        </p>

        <h2 className="text-base font-medium text-foreground">Why we use your information</h2>
        <p>We use what you share with us to:</p>
        <ul className="list-disc pl-5">
          <li>Calculate your Business Minded Score and generate your assessment report</li>
          <li>Deliver your Business Clarity Session and your written Clarity Plan afterward</li>
          <li>Send transactional email, like purchase receipts</li>
          <li>Operate, maintain, and improve the service</li>
        </ul>
        <p>
          We only send non-transactional follow-ups — such as tips, updates, or information
          about additional features — if you explicitly opt in. You can opt out at any time
          using the unsubscribe link in any marketing email, or by emailing
          hello@bebusinessminded.com. We may in the future email existing customers about
          additional features we offer; the same opt-in and opt-out rules will apply. We never
          use your Clarity Session intake answers for marketing purposes — that information is
          used solely to prepare for and deliver your session.
        </p>

        <h2 className="text-base font-medium text-foreground">
          Who processes your information
        </h2>
        <p>
          We share information with the following service providers, each of whom processes it
          only to help us run Business Minded:
        </p>
        <ul className="list-disc pl-5">
          <li>
            <strong className="text-foreground">Stripe</strong> — processes your payment. We
            never see or store your card details. (
            <a className="underline" href="https://stripe.com/privacy">
              Stripe Privacy Policy
            </a>
            )
          </li>
          <li>
            <strong className="text-foreground">Resend</strong> — sends transactional email,
            including purchase receipts and our internal new-intake alerts. (
            <a className="underline" href="https://resend.com/legal/privacy-policy">
              Resend Privacy Policy
            </a>
            )
          </li>
          <li>
            <strong className="text-foreground">Vercel</strong> — hosts the site. (
            <a className="underline" href="https://vercel.com/legal/privacy-policy">
              Vercel Privacy Policy
            </a>
            )
          </li>
          <li>
            <strong className="text-foreground">Neon</strong> — hosts our database. (
            <a className="underline" href="https://neon.tech/privacy">
              Neon Privacy Policy
            </a>
            )
          </li>
          <li>
            <strong className="text-foreground">Namecheap Private Email</strong> — hosts our
            hello@bebusinessminded.com mailbox, which we may use to correspond with you,
            including to send your written Clarity Plan. (
            <a
              className="underline"
              href="https://www.namecheap.com/legal/general/privacy-policy/"
            >
              Namecheap Privacy Policy
            </a>
            )
          </li>
          <li>
            <strong className="text-foreground">Microsoft Teams, Google Meet, or Zoom</strong>{" "}
            — your 75-minute Clarity Session may be conducted over one of these video
            platforms, depending on what works best for you. Whichever platform is used
            processes your name and call/meeting activity to host the session. (
            <a className="underline" href="https://privacy.microsoft.com/privacystatement">
              Microsoft Privacy Statement
            </a>
            ,{" "}
            <a className="underline" href="https://policies.google.com/privacy">
              Google Privacy Policy
            </a>
            ,{" "}
            <a className="underline" href="https://explore.zoom.us/en/privacy/">
              Zoom Privacy Statement
            </a>
            )
          </li>
        </ul>
        <p>
          These providers may process data in the United States and other countries where they
          operate; see each provider&apos;s privacy notice for details.
        </p>
        <p>
          We use reasonable administrative, technical, and physical safeguards to protect your
          information. No method of transmission or storage is 100% secure.
        </p>
        <p>
          This service is intended for business owners and is not directed to children under
          18. We do not knowingly collect personal information from children.
        </p>
        <p>
          We do not sell your personal data to anyone. Access to purchase and intake records is
          limited to internal admin use for fulfilling your session.
        </p>

        <h2 className="text-base font-medium text-foreground">
          How long we keep your information
        </h2>
        <p>
          <strong className="text-foreground">Transaction and payment records.</strong> We
          retain purchase and payment records — amounts, dates, status, and invoices — for 7
          years from the date of the transaction. This matches IRS record-retention guidance,
          which includes 3-year, 6-year, and 7-year limitation periods depending on the
          situation; keeping records for 7 years covers all of them.
        </p>
        <p>
          <strong className="text-foreground">
            Clarity Session intake and Health Check data.
          </strong>{" "}
          We retain your Clarity Session intake answers for 24 months after your session is
          delivered, and your Health Check assessment answers and any contact details you
          provide for 24 months after you submit them. After that, we delete them.
        </p>
        <p>
          <strong className="text-foreground">Exceptions.</strong> We may retain records longer
          than these periods when we&apos;re legally required to — for example, for tax,
          bookkeeping, or fraud-prevention purposes. Deletion requests remove your data from
          our active systems; information already stored in backups or email archives will age
          out on its normal cycle rather than being deleted immediately.
        </p>
        <p>
          <strong className="text-foreground">De-identified and aggregated data.</strong> We
          may retain and use information that&apos;s been de-identified or aggregated so that
          it no longer identifies you — including after a deletion request — and we may keep
          that data indefinitely.
        </p>

        <h2 className="text-base font-medium text-foreground">Your rights and choices</h2>
        <p>
          You can contact us at <strong className="text-foreground">hello@bebusinessminded.com</strong>{" "}
          at any time to access, correct, or delete your information, or to ask questions
          about this policy.
        </p>
        <p>
          If you ask us to delete your Health Check contact details before the 24-month
          retention period ends, we&apos;ll remove your name, email, company, website, and
          consent records from our active systems and decouple them from your assessment
          responses. We may retain those assessment responses without direct identifiers until
          they&apos;re otherwise deleted. If you&apos;d like your assessment answers deleted
          too, send us your results link and we&apos;ll remove them.
        </p>
        <p>
          We may ask you to verify your identity before acting on a request — for example, by
          replying from the email address we have on file, or by providing your results link.
        </p>
        <p>
          Some information can&apos;t be deleted immediately: records we&apos;re legally
          required to keep, and data still sitting in backups until they rotate, will persist
          per the retention policy above.
        </p>

        <h2 className="text-base font-medium text-foreground">Changes to this policy</h2>
        <p>
          We&apos;ll update this page, along with its version and date, whenever our practices
          change.
        </p>
      </section>
    </main>
  );
}
