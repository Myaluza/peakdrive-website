import { Link } from "react-router-dom";
import LegalPage from "../components/LegalPage";
import type { TocItem } from "../components/LegalPage";
import { site, emailLink, plusPlans, plusSubscription } from "../data/site";
import "../styles/legal.css";

const toc: TocItem[] = [
  { id: "acceptance", label: "Acceptance" },
  { id: "eligibility", label: "Eligibility" },
  { id: "service", label: "The service" },
  { id: "no-guarantee", label: "No guarantee of earnings" },
  { id: "community", label: "Community content" },
  { id: "membership", label: "Phanda Plus" },
  { id: "acceptable-use", label: "Acceptable use" },
  { id: "ip", label: "Intellectual property" },
  { id: "disclaimers", label: "Disclaimers" },
  { id: "liability", label: "Limitation of liability" },
  { id: "termination", label: "Termination" },
  { id: "law", label: "Governing law" },
  { id: "changes", label: "Changes" },
  { id: "contact", label: "Contact" },
];

export default function Terms() {
  return (
    <LegalPage
      title="Terms of Service"
      description={`The terms governing your use of the ${site.appName} app and website.`}
      path="/terms"
      toc={toc}
    >
      <h2 id="acceptance">1. Acceptance of these terms</h2>
      <p>
        These Terms of Service (&ldquo;Terms&rdquo;) govern your use of the {site.appName} mobile
        app and website (together, the &ldquo;Service&rdquo;), operated by {site.legalName}{" "}
        (registration number {site.registrationNumber}). By downloading, accessing or using the
        Service, you agree to these Terms. If you don't agree, please don't use the Service.
      </p>

      <h2 id="eligibility">2. Eligibility</h2>
      <p>
        The Service is intended for licensed e-hailing drivers and for event organisers in South
        Africa. You must be at least 18 years old and able to enter into a binding agreement to use
        it. You are responsible for complying with the rules of any ride-hailing platform you drive
        for and with all applicable traffic and safety laws.
      </p>

      <h2 id="service">3. The service</h2>
      <p>
        {site.appName} tracks local events and displays &ldquo;busy circles&rdquo; on a map to help
        you anticipate demand. Drivers can share live reports and rate events; event organisers and{" "}
        {site.appName} add the events. Features and supported cities may change over time.
      </p>
      <p>
        <strong>Independent app.</strong> {site.appName} isn&rsquo;t affiliated with, endorsed by or
        sponsored by any e-hailing company, and works alongside whichever platforms you drive for.
      </p>
      <p>
        <strong>Drive safely.</strong> Never interact with the app while your vehicle is moving.
        Always follow the road rules and prioritise safety over any information the app provides.
      </p>

      <h2 id="no-guarantee">4. No guarantee of demand or earnings</h2>
      <p>
        Busy circles, busy windows, expected-demand levels and event finish times are{" "}
        <strong>estimates and predictions</strong>, generated in part by automated and AI-based
        processing of third-party data. They may be inaccurate, incomplete or out of date.{" "}
        {site.appName} does <strong>not guarantee</strong> ride requests, demand, income or any
        particular outcome, and you rely on the information at your own discretion.
      </p>

      <h2 id="community">5. Community content</h2>
      <p>
        You may share live reports, ride reports, event ratings and, as an event organiser, event
        listings. You are responsible for the content you submit and confirm that it is accurate and
        lawful. You grant {site.appName} a non-exclusive, royalty-free licence to use, display and
        distribute your submissions within the Service. We may moderate, edit or remove submissions
        — including through automated checks — and may suspend accounts that submit false or abusive
        content.
      </p>

      <p>
        <strong>Event organisers.</strong> If you use {site.appName} as an event organiser, you
        confirm that you organise, or are authorised to list, every event you add, and you agree to
        keep its date, times, expected crowd and any link you add accurate, and to cancel it in the
        app if it won&rsquo;t go ahead. Details read from a screenshot are a draft: check and
        correct them before you submit. Drivers rely on these listings to plan their work. We check
        each event online, and review the ones we can&rsquo;t confirm, before they go live. We
        verify organisers once, show your organisation name on your events once you&rsquo;re
        verified, and may withdraw verification, remove listings or links, or suspend your account
        for false, misleading or duplicate listings. A link you add must go to a page about the
        event; we may remove any other link.
      </p>

      <p>
        <strong>Danger reports.</strong> Report only danger you have seen yourself, where you are,
        and only once you have stopped safely. A false or malicious report can put people at risk
        and harm a place&rsquo;s name, and we may remove it and suspend your account. Danger reports
        come from drivers and are not checked by {site.appName}: they may be wrong, out of date or
        missing, and the absence of a report doesn&rsquo;t mean a place is safe.
      </p>

      <h2 id="membership">6. Phanda Plus</h2>
      <p>
        {site.appName} is free to use and supported by ads. The free tier keeps the live map, the
        events list with each event&rsquo;s details, event alerts, live reports, and the shift log.
        A driver without Plus can watch a short ad to see one event&rsquo;s worth-it verdict. Phanda
        Plus adds the features listed on the <Link to="/plus">Phanda Plus</Link> page, such as the
        shift planner and earnings insights. Plus can also be given free (below). These terms apply
        to buying it:
      </p>
      <ul>
        <li>
          <strong>Paying.</strong> You buy Plus in the {site.appName} app installed from Google
          Play, through Google Play&rsquo;s billing. Google processes the payment under the Google
          Play terms, and we never see your card or bank details. Plus isn&rsquo;t sold anywhere
          else: not on this website, and not in the app downloaded from this site.
        </li>
        <li>
          <strong>Prices.</strong> Plus costs{" "}
          {plusPlans.map((p, i) => (
            <span key={p.period}>
              {i > 0 && (i === plusPlans.length - 1 ? " or " : ", ")}
              <strong>
                R{p.priceRand} for {p.period}
              </strong>
            </span>
          ))}
          , paid once as a pass, or <strong>R{plusSubscription.priceRand} a month</strong> as a
          subscription. Google Play shows the final price before you pay. We&rsquo;ll show any price
          change in the app before it applies to you, and Google Play tells subscribers before a new
          price is charged.
        </li>
        <li>
          <strong>Passes and the subscription.</strong> A pass is a single purchase: Plus runs for
          the day, week or month you chose and then stops, and you&rsquo;re never charged again for
          it. The monthly subscription renews automatically and Google Play charges you each month
          until you cancel it. You can cancel at any time in Google Play; Plus then runs until the
          end of the month you paid for and isn&rsquo;t charged again. While a subscription is
          running, passes aren&rsquo;t sold. If a renewal payment fails, Google Play may give you a
          short time to fix it before Plus stops.
        </li>
        <li>
          <strong>Refunds.</strong> Plus starts as soon as Google confirms your payment. You can ask
          for a refund through Google Play, under Google Play&rsquo;s refund policy. If a purchase
          is refunded, we may remove the Plus time it bought, and a refunded subscription ends
          straight away. This doesn&rsquo;t limit any right you have under the Consumer Protection
          Act or the Electronic Communications and Transactions Act. If you&rsquo;re charged but
          Plus doesn&rsquo;t switch on, contact us and we&rsquo;ll put it right.
        </li>
        <li>
          <strong>Plus given free.</strong> Each new account gets 7 days of Plus when it signs up,
          once per driver. When a new driver enters your invite code, they get a day of Plus, and
          you get a day when they open {site.appName} again on a later day, up to 10 days a month.
          Free days have no cash value and can&rsquo;t be exchanged. We may remove free days, and
          suspend invite rewards, where accounts were created or used to collect them unfairly, for
          example several accounts for one person.
        </li>
        <li>
          <strong>Plus belongs to your account.</strong> It stays with you if you change phones or
          reinstall, and ends if you delete your account.
        </li>
        <li>
          <strong>Ad-free time without paying.</strong> You can also earn ad-free time with live
          reports, ride reports and event ratings, or by choosing to watch a rewarded ad. Ad-free
          time includes offline use.
        </li>
      </ul>
      <p>
        See <Link to="/plus">Phanda Plus</Link> for a plain-language summary, and our{" "}
        <Link to="/privacy#plus">Privacy Policy</Link> for what we keep about your Plus.
      </p>

      <h2 id="acceptable-use">7. Acceptable use</h2>
      <p>You agree not to:</p>
      <ul>
        <li>use the Service for any unlawful purpose;</li>
        <li>submit false, misleading or abusive event content;</li>
        <li>
          scrape, copy or resell the event feed or any part of the Service without permission;
        </li>
        <li>attempt to disrupt, reverse-engineer or gain unauthorised access to the Service; or</li>
        <li>interfere with other drivers' use of the Service.</li>
      </ul>

      <h2 id="ip">8. Intellectual property</h2>
      <p>
        The Service, including its software, design, branding and content (excluding your
        submissions), is owned by {site.appName} and protected by law. We grant you a limited,
        personal, non-transferable licence to use the app for its intended purpose. You may not use
        our name or branding without permission.
      </p>

      <h2 id="disclaimers">9. Disclaimers</h2>
      <p>
        The Service is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;, without
        warranties of any kind, whether express or implied, to the fullest extent permitted by law.
        We do not warrant that the Service will be uninterrupted, error-free, or that event
        information will be accurate.
      </p>
      <p>
        <strong>Safety features.</strong> The SOS button opens your phone&rsquo;s dialer or the app
        you choose; {site.appName} does not contact the police, an ambulance or anyone else for you.
        Shift check-in depends on your phone, its connection, WhatsApp and our servers working, and
        can only report where your phone was when {site.appName} was last open. Use these features
        as an extra, not as your only way of staying safe, and in an emergency call for help
        directly.
      </p>

      <h2 id="liability">10. Limitation of liability</h2>
      <p>
        To the maximum extent permitted by law, {site.appName} and its operator will not be liable
        for any indirect, incidental or consequential loss, or for any loss of income, profit or
        opportunity, arising from your use of — or inability to use — the Service or your reliance
        on any information in it. Nothing in these Terms limits liability that cannot be limited
        under South African law.
      </p>

      <h2 id="termination">11. Termination</h2>
      <p>
        You may stop using the Service and delete your account at any time (see{" "}
        <Link to="/delete-account">Account &amp; Data Deletion</Link>). We may suspend or terminate
        your access if you breach these Terms or misuse the Service.
      </p>

      <h2 id="law">12. Governing law</h2>
      <p>
        These Terms are governed by the laws of {site.jurisdiction}, and you submit to the
        jurisdiction of its courts.
      </p>

      <h2 id="changes">13. Changes to these terms</h2>
      <p>
        We may update these Terms from time to time. We'll revise the &ldquo;Last updated&rdquo;
        date above and, for material changes, notify you in the app. Continued use after changes
        take effect means you accept the updated Terms.
      </p>

      <h2 id="contact">14. Contact</h2>
      <p>
        Questions about these Terms? Email <a href={emailLink}>{site.supportEmail}</a>. See also our{" "}
        <Link to="/privacy">Privacy Policy</Link>.
      </p>
      <p>
        {site.legalName} (registration number {site.registrationNumber}). Registered office and
        address for legal notices: {site.registeredAddress}.
      </p>
    </LegalPage>
  );
}
