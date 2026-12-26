import { Link } from "react-router-dom";
import LegalPage from "../components/LegalPage";
import type { TocItem } from "../components/LegalPage";
import { site, emailLink } from "../data/site";
import "../styles/legal.css";

const toc: TocItem[] = [
  { id: "who-we-are", label: "Who we are" },
  { id: "data-we-collect", label: "Information we collect" },
  { id: "how-we-use", label: "How we use it" },
  { id: "legal-basis", label: "Lawful basis" },
  { id: "sharing", label: "How we share it" },
  { id: "ads", label: "Advertising" },
  { id: "analytics", label: "Analytics" },
  { id: "location", label: "Location data" },
  { id: "notifications", label: "Push notifications" },
  { id: "plus", label: "Phanda Plus and payments" },
  { id: "retention", label: "Data retention" },
  { id: "security", label: "Security" },
  { id: "your-rights", label: "Your rights" },
  { id: "deletion", label: "Deleting your account" },
  { id: "children", label: "Children" },
  { id: "transfers", label: "International transfers" },
  { id: "changes", label: "Changes" },
  { id: "contact", label: "Contact" },
];

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      description={`How ${site.appName} collects, uses and protects your personal information under POPIA.`}
      path="/privacy"
      toc={toc}
    >
      <h2 id="who-we-are">1. Who we are</h2>
      <p>
        {site.appName} (&ldquo;{site.appName}&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;), operated
        by {site.legalName} (registration number {site.registrationNumber}), provides a mobile app
        that helps e-hailing drivers in South Africa find high-demand areas by tracking local events
        in real time. This policy explains what personal information we process when you use the{" "}
        {site.appName} app and website, and your rights under the{" "}
        <strong>Protection of Personal Information Act, 2013 (POPIA)</strong>.
      </p>
      <p>
        The responsible party for your personal information is {site.legalName}. Our Information
        Officer, registered with the Information Regulator, is {site.informationOfficer}. You can
        reach them, and us, at <a href={emailLink}>{site.supportEmail}</a>.
      </p>

      <h2 id="data-we-collect">2. Information we collect</h2>
      <p>We collect only what we need to run Phanda:</p>
      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Examples</th>
              <th>Why we collect it</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Account &amp; profile</td>
              <td>
                Email address and authentication identifiers (you sign in with Google), display
                name, home city, whether you use Phanda as a driver or an event organiser, your
                notification and location preferences, and the area your map shows (a town you
                picked, or around you, and how far).
              </td>
              <td>To create, secure and manage your account.</td>
            </tr>
            <tr>
              <td>Location</td>
              <td>
                Approximate and precise device location while the app is in use, and — only if you
                switch on <strong>Safety while driving</strong> — in the background, even when the
                app is closed. Plus a single stored <strong>approximate</strong> position (roughly
                which area you're in) held against your device while Location is switched on.
              </td>
              <td>
                To centre the map on you and show nearby busy circles, to work out how long you'd
                need to reach an event so an event alert arrives in time to be useful, and — with
                Safety while driving on — to warn you about hotspots and danger near you and tell
                you as an event near you gets busy. We keep only your latest approximate position —
                never a history of where you've been — and it is deleted the moment you switch
                Location off, or after 7 days without an update.
              </td>
            </tr>
            <tr>
              <td>Event ratings &amp; past submissions</td>
              <td>
                Your ratings of how busy an event actually turned out to be. If you added events or
                verified other drivers&rsquo; events before drivers stopped adding events in
                December 2026, those submissions and votes, with the pin you placed.
              </td>
              <td>
                To correct our demand predictions against what drivers actually found, and to keep
                the events already on the shared map.
              </td>
            </tr>
            <tr>
              <td>Event organiser profile &amp; listings</td>
              <td>
                If you use Phanda as an event organiser: your organisation name, a contact person,
                phone number and email address, an optional website and description, and whether we
                have verified you. For each event you list: its name, venue, address, date, start
                and end times, expected attendance, type, map pin and, if you add one, a link to the
                event&rsquo;s page or tickets. Screenshots you pick to fill in an event are read
                once and never stored (see below).
              </td>
              <td>
                To confirm you are a genuine organiser and to publish your events on drivers&rsquo;
                maps. Drivers see your events, any event link you add and, once you are verified,
                your organisation name. Your contact details are seen only by Phanda staff, for
                verification, and are never shown to drivers or shared for marketing.
              </td>
            </tr>
            <tr>
              <td>Ride reports</td>
              <td>
                If you answer the follow-up prompt after an event, we record whether you went,
                whether you got a ride, and roughly how long you waited — linked to your account and
                to that event. You can skip the prompt, and skipping is recorded as a skip.
              </td>
              <td>
                To measure whether a predicted busy window was real, which is how the predictions
                get better. Answers are also averaged per venue and shown to other drivers as a
                venue&rsquo;s track record (&ldquo;usually busy&rdquo;), but only once at least
                three different drivers have rated it, and never with who said what.
              </td>
            </tr>
            <tr>
              <td>&quot;I&apos;m going&quot; declarations</td>
              <td>
                When you tap &quot;I&apos;m going&quot; on an event, we record that against your
                account and that event.
              </td>
              <td>
                To show other drivers how many are heading to the same place, so you can judge
                whether an event is worth the drive. Other drivers, and the organiser of an event
                listed by its organiser, see only the count, never who. We also use it to remind you
                before that event gets busy, and to tell you if its date, time or place changes, or
                it&rsquo;s taken off the map.
              </td>
            </tr>
            <tr>
              <td>Live reports</td>
              <td>
                When you tap Report on the map, whether it&rsquo;s busy or dead where you are, the
                time, and your position rounded to about 110 metres — linked to your account.
              </td>
              <td>
                To show other drivers what it&rsquo;s like there right now. They see only a dot and
                a count for the area, for 30 minutes, never your name. Your account is used to limit
                how often you can report and to credit your ad-free time.
              </td>
            </tr>
            <tr>
              <td>Danger reports</td>
              <td>
                When you report danger, what kind it is (for example a hijacking), the time, and
                your position rounded to about 110 metres — linked to your account. When you say a
                report is still there or not, your answer, linked to your account.
              </td>
              <td>
                To warn other drivers. They see a marker, its kind, its age and how many drivers
                confirmed or disputed it, never who reported it. Your account is used to limit how
                often you can report, to stop one driver voting twice, and to look into false
                reports. Confirmed hijacking and robbery reports are also kept, without your
                account, to show hotspots.
              </td>
            </tr>
            <tr>
              <td>Trusted contact</td>
              <td>
                If you add one in Safety: their name and mobile number, and whether they have agreed
                to messages from Phanda on WhatsApp.
              </td>
              <td>
                So the SOS button can open a text or WhatsApp to them and get a call to them ready,
                and, if you use shift check-in, so we can message them when you miss one. Add only
                someone who is happy to be your contact; they can reply STOP at any time.
              </td>
            </tr>
            <tr>
              <td>Feedback</td>
              <td>
                What you send from &ldquo;Send feedback&rdquo; or the &ldquo;How&rsquo;s Phanda
                working for you?&rdquo; card: the topic or your answer, your message, the app
                version and phone model it came from, whether alerts and location are allowed on
                that phone, how old your last saved position is (not the position itself), and the
                number of the last error on that phone, if there was one. Without a connection it
                waits on your phone, for up to a week, until it can be sent.
              </td>
              <td>To fix problems and decide what to improve. Nobody else sees it.</td>
            </tr>
            <tr>
              <td>Shift check-in</td>
              <td>
                If you ask Phanda to check on you during a shift: the time you&rsquo;ll check in by,
                and your latest position while Phanda is open (one position, overwritten, not a
                trail).
              </td>
              <td>
                To remind you before the time and, if you haven&rsquo;t checked in, to send your
                contact a WhatsApp with your name, the check-in time, when your phone was last seen
                and a map link to where.
              </td>
            </tr>
            <tr>
              <td>Invite codes</td>
              <td>
                Your invite code and, if you joined with someone&rsquo;s code, which account invited
                you, when you used it, and when your inviter&rsquo;s day was given.
              </td>
              <td>
                To give you each a day of Phanda Plus, your inviter&rsquo;s once you open the app
                again on another day, and to stop the same invite being used twice. Neither of you
                can see the other&rsquo;s details through it.
              </td>
            </tr>
            <tr>
              <td>Push tokens</td>
              <td>
                Your device's push notification token, the city it's registered to, and — while
                Location is on — the latest approximate position described above.
              </td>
              <td>
                To send event alerts for your city, and the alert as an event gets busy only when
                you're close by.
              </td>
            </tr>
            <tr>
              <td>Advertising identifiers</td>
              <td>Your device advertising ID and ad-interaction data, via Google AdMob.</td>
              <td>To display non-personalised ads on the free tier (see section 6).</td>
            </tr>
            <tr>
              <td>Usage analytics</td>
              <td>
                The name of an action you take (for example opening the app, submitting an event or
                rating an event), the city you have selected, and a random identifier generated on
                your device — via Google Analytics. Not your account, not your email, not your
                location.
              </td>
              <td>
                To see which parts of the app are actually used and where drivers get stuck. Only if
                you say yes when the app asks; you can change your answer in the app&rsquo;s
                Settings.
              </td>
            </tr>
            <tr>
              <td>Diagnostics</td>
              <td>
                Crash reports, error logs and basic device info (model, OS version), via Sentry,
                tagged with your account&rsquo;s random ID (never your name or email) so we can tell
                whether one driver or many are affected.
              </td>
              <td>To keep the app stable and fix problems.</td>
            </tr>
            <tr>
              <td>Support messages</td>
              <td>The content of emails you send us.</td>
              <td>To respond to and support you.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        <strong>Not collected:</strong> the shift and earnings log in the app is stored only on your
        phone. We never receive your shifts, hours or earnings, and logging out or uninstalling the
        app deletes them. Read-aloud alerts use your phone&rsquo;s own text-to-speech.
      </p>

      <h2 id="how-we-use">3. How we use your information</h2>
      <ul>
        <li>Operate the live event map and event feed.</li>
        <li>Authenticate you and keep your account secure.</li>
        <li>
          Send the notifications you've enabled, timed — where you've enabled Location — to how long
          it would take you to reach the event.
        </li>
        <li>Check and publish the events organisers submit.</li>
        <li>Improve our demand estimates using drivers' ratings of past events.</li>
        <li>Show ads on the free tier.</li>
        <li>
          Measure which features are used, so we fix what&rsquo;s broken rather than guessing — only
          if you agree to it.
        </li>
        <li>Diagnose crashes and improve the app.</li>
        <li>Prevent fraud and abuse, and comply with our legal obligations.</li>
      </ul>

      <h2 id="legal-basis">4. Our lawful basis for processing (POPIA)</h2>
      <p>Depending on the activity, we rely on:</p>
      <ul>
        <li>
          <strong>Your consent</strong> — for example, location access, push notifications and the
          usage analytics described in section 7. You can withdraw consent at any time. We do not
          rely on consent for advertising, because we do not personalise ads (see section 6).
        </li>
        <li>
          <strong>Performance of our agreement</strong> with you (our Terms of Service) to provide
          the app.
        </li>
        <li>
          <strong>Our legitimate interests</strong> — keeping the service secure, preventing abuse
          and fixing crashes.
        </li>
        <li>
          <strong>Legal obligations</strong> where the law requires us to process or retain data.
        </li>
      </ul>

      <h2 id="sharing">5. How we share information</h2>
      <p>
        <strong>We do not sell your personal information.</strong> We share limited data with the
        operators (sub-processors) that run Phanda:
      </p>
      <ul>
        <li>
          <strong>Supabase</strong> — authentication, database and account data hosting.
        </li>
        <li>
          <strong>Render</strong> — hosting for our events backend.
        </li>
        <li>
          <strong>Google</strong> — Maps (map display &amp; geocoding), AdMob (ads), Analytics
          (usage measurement), Firebase Cloud Messaging (push delivery), Google Sign-In and Google
          Play billing (payments for Plus, see section 10).
        </li>
        <li>
          <strong>Sentry</strong> — crash and error reporting.
        </li>
        <li>
          <strong>Cyber Circuit</strong> — hosting for this website and our support email, and
          storage for encrypted backups of our database. It receives the standard request details
          any website sees (your IP address, browser and the page requested), and any emails you
          send us.
        </li>
        <li>
          <strong>GitHub</strong> and <strong>Google Drive</strong> — GitHub makes those backups,
          and both store copies of them. The backups include account data. They are kept for up to
          90 days and then deleted.
        </li>
        <li>
          <strong>Expo</strong> — push notification relay for older versions of the app. It receives
          your device&rsquo;s push token and the alert text.
        </li>
        <li>
          <strong>Meta (WhatsApp)</strong> — only if you use shift check-in: your trusted
          contact&rsquo;s number and, if you miss a check-in, the message we send them (your name,
          the check-in time, when your phone was last seen and a map link). Also any message your
          contact sends Phanda&rsquo;s WhatsApp number, such as agreeing or replying STOP.
        </li>
        <li>
          <strong>Google Gemini</strong> — enriching events found in public event listings (for
          example estimating a finish time), checking organisers&rsquo; events online, and reading
          the screenshots an organiser picks to fill in an event. It is never sent your name, email
          address or account identifier.
        </li>
      </ul>
      <p>
        <strong>Other drivers</strong> see a limited amount too: the events you list as an
        organiser, and the live and danger reports you make, without your name. Your account
        identifier and email address are not shared with them.
      </p>
      <p>
        We may also disclose information where required by law, or to protect the rights, safety and
        property of Phanda and our users.
      </p>
      <p>
        The public event feed is built from events listed publicly on ticketing sites, event
        listings and sports fixture lists, with <strong>Google Gemini</strong> filling in details
        such as a finish time; none of that touches your personal account information. When{" "}
        <strong>an organiser adds an event from screenshots</strong>, each image is sent to Google
        Gemini once to read the event details, then discarded: we never store it. What it reads is
        only a draft, which the organiser checks and corrects before submitting. A submitted event
        is then checked online with Google Gemini, using only the event&rsquo;s details, never the
        organiser&rsquo;s name, email address or account identifier.
      </p>
      <p>
        An organiser&rsquo;s event that is a likely duplicate of one already on the map can be
        turned away automatically, and one we can&rsquo;t confirm online waits for a person to
        review it. If you think one of yours was wrongly turned away, email{" "}
        <a href={emailLink}>{site.supportEmail}</a> and ask for a human review.
      </p>
      <p>
        Rain alerts use the <strong>MET Norway</strong> weather forecast. Our server asks it for the
        forecast at six towns across KwaZulu-Natal, and shows you the one nearest the area your map
        is set to. To choose it, the app tells our server the centre of your map rounded to about 10
        km, without your account; your location and account are never sent to MET Norway.
      </p>

      <h2 id="ads">6. Advertising</h2>
      <p>
        On the free tier, Phanda shows ads through Google AdMob.{" "}
        <strong>We request non-personalised ads only.</strong> Every ad the app asks for is flagged
        this way, so what you are shown is not based on a profile of your interests or your
        behaviour in other apps. There is no setting to turn personalisation on, because we never
        turn it on.
      </p>
      <p>
        Non-personalised ads still use your device advertising ID for frequency capping and to
        measure whether an ad worked. You can reset or limit that identifier in your device
        settings. Google's handling of advertising data is governed by Google's own privacy policy.
      </p>

      <h2 id="analytics">7. Analytics</h2>
      <p>
        We use <strong>Google Analytics</strong> to count how the app is used — which screens get
        opened, whether sign-in succeeds, whether people who start submitting an event finish. It
        tells us what is broken or ignored. It is not used to advertise to you, and it is kept
        separate from the advertising identifier described above.
      </p>
      <p>What is sent, precisely:</p>
      <ul>
        <li>
          The <strong>name of an action</strong> — one of a short fixed list such as opening the
          app, signing in, selecting a city, submitting an event, tapping &ldquo;I&rsquo;m
          going&rdquo;, or answering one of the after-event questions.
        </li>
        <li>
          A little context about that action: the city you selected, whether a submission was
          accepted, the rating you gave an event, or how long you waited.
        </li>
        <li>
          A <strong>random identifier</strong> created on your device the first time the app runs,
          so separate actions can be recognised as one session. It is not your account, your email
          or your device advertising ID, and it is never linked to them.
        </li>
      </ul>
      <p>
        What is not sent: your location, your name or email, the text of anything you submit, or any
        identifier that points back to you as a person.
      </p>
      <p>
        <strong>Nothing is sent until you agree.</strong> The app asks once, when you sign in,
        whether you want to help this way; until you answer, and if you say no, nothing goes to
        Google Analytics. You can change your answer at any time under <strong>Analytics</strong> in
        the app&rsquo;s <strong>Settings</strong>. It takes effect immediately — not at the next
        restart — and every feature works the same either way.
      </p>
      <p>
        Google processes this on our behalf under its own terms, and the data may be handled outside
        South Africa — see <a href="#transfers">International transfers</a>.
      </p>

      <h2 id="location">8. Location data</h2>
      <p>
        We use your location for the things below. First, to centre the map on you and show nearby
        busy circles while you're using the app — that use is live and nothing is retained.
      </p>
      <p>
        Second, when an organiser <strong>submits an event</strong>,{" "}
        <strong>the pin they place on the venue is saved with the event</strong> — that is the point
        of it, since the pin is what puts the event on drivers' maps. It is the venue&rsquo;s
        location, not a record of anyone&rsquo;s movements, and it stays with the event for as long
        as the event does. Events drivers added before December 2026 keep the pin placed then.
      </p>
      <p>
        Third, if you have both Location and Notifications switched on, we store your{" "}
        <strong>latest approximate position</strong> against your device so the alert as an event
        gets busy only reaches drivers close enough to get there in time, and so a danger warning
        only reaches drivers within 3 km of it. Without it you still get the alerts an hour before
        an event starts and ends, which go to every driver whose chosen area includes the event, but
        not the other two.
      </p>
      <p>
        Fourth, when you <strong>report danger</strong>, your position at that moment, rounded to
        about 110 metres, is saved with the report and shown to other drivers as a marker, without
        your name. If another driver confirms a hijacking or robbery, its place, kind and date are
        kept for 12 months with no link to you, so repeated places can be shown as hotspots.
      </p>
      <p>
        Fifth, if you start a <strong>shift check-in</strong>, your latest position is saved against
        it every few minutes while Phanda is open, overwritten each time, so your contact can be
        told where your phone was last seen if you miss the check-in. Phanda never reads your
        location in the background for this. The <strong>SOS button</strong> reads your position
        only to put it in a message you send yourself; we don&rsquo;t receive it.
      </p>
      <p>
        Sixth, only if you switch on <strong>Safety while driving</strong> (in the app&rsquo;s
        Safety screen; it is off until you do), Phanda reads your location{" "}
        <strong>in the background, even when the app is closed or not in use</strong>, about every
        30 seconds, while a notification shows the whole time. On your phone, it is used to warn you
        when you enter a hijacking hotspot, and to tell you when the phone&rsquo;s battery saving
        stopped Phanda on the road: for that, your phone remembers your latest approximate position
        itself. It also keeps the stored approximate position described above up to date — refreshed
        when you&rsquo;ve moved about 2 km or every 30 minutes — so danger warnings from other
        drivers, and the alert as an event near you gets busy, reach you on the road. Nothing else
        is sent or kept: no route, no trail and no history. Turn it off in Safety at any time;
        switching Location off, removing the &ldquo;Allow all the time&rdquo; permission or signing
        out turns it off too.
      </p>
      <p>What that does and doesn't mean:</p>
      <ul>
        <li>
          We keep <strong>one</strong> current position per device, overwritten as it changes — not
          a trail, journey history or record of where you have been.
        </li>
        <li>
          It is refreshed only when you have moved a meaningful distance or the stored position has
          become stale, not continuously — while the app is open, or in the background only with
          Safety while driving on.
        </li>
        <li>It is never shown to other drivers and never used to advertise to you.</li>
        <li>
          Switching <strong>Location</strong> off in the app's <strong>Settings</strong> deletes it
          immediately. Revoking the permission in your device settings stops any further collection,
          and a position that hasn&rsquo;t been updated for 7 days is cleared automatically.
        </li>
      </ul>
      <p>
        The app still works with Location off — you simply pick your city manually, and event alerts
        fall back to a fixed lead time rather than one based on your distance.
      </p>

      <h2 id="notifications">9. Push notifications</h2>
      <p>
        If you enable notifications, we store a push token tagged with your city so alerts stay
        limited to your area, along with the approximate position described above where you've also
        enabled Location. We also keep a record of which alerts we've already sent your device, so
        you aren't sent the same one twice.
      </p>
      <p>
        How many alerts you receive is governed by your own settings, not by a daily limit we
        impose. In <strong>Alert preferences</strong> you choose whether to get the start, early and
        nearby alerts, the minimum busyness worth alerting you about, and which kinds of event
        count. There is no cap beyond those choices.
      </p>
      <p>
        You can turn notifications off at any time in <strong>Settings</strong>, which deletes your
        push tokens.
      </p>

      <h2 id="plus">10. Phanda Plus and payments</h2>
      <p>
        Plus can be given free, or bought in the app installed from Google Play, through{" "}
        <strong>Google Play&rsquo;s billing</strong>. Google processes the payment under its own
        terms and privacy policy. You pay Google, not us, so we never see or keep your card number
        or bank details. We keep only:
      </p>
      <ul>
        <li>
          a record of each <strong>purchase</strong>: the plan, the amount, when it was made,
          whether it went through, and Google&rsquo;s order reference for it, which we check with
          Google before switching Plus on;
        </li>
        <li>
          for a <strong>subscription</strong>, what Google tells us about it: whether it&rsquo;s
          running, cancelled, refunded or waiting for a failed payment to be fixed, when the month
          you paid for ends, and whether it will renew, so we can keep your Plus in step with it;
        </li>
        <li>
          a record of each <strong>free gift</strong> of Plus: whether it was your free first week
          or an invite day, how many days, and when; and
        </li>
        <li>
          when your <strong>Plus ends</strong>.
        </li>
      </ul>
      <p>
        These records are linked to your account and kept while your account exists. When you delete
        your account, the gift and subscription records are deleted. Purchase records are kept for
        five years after the purchase, because tax law requires it, but are no longer linked to you.
      </p>

      <h2 id="retention">11. Data retention</h2>
      <p>
        We keep your account and profile data while your account is active. When you delete your
        account, we delete your personal data (see{" "}
        <Link to="/delete-account">Deleting your account</Link>), except where we must retain
        limited records to comply with the law, resolve disputes or prevent abuse.
      </p>
      <p>Specific periods, where we can state one:</p>
      <ul>
        <li>
          <strong>
            Events, &quot;I&apos;m going&quot; declarations, and the record of alerts about them
          </strong>{" "}
          — deleted once the event is more than 7 days past.
        </li>
        <li>
          <strong>Your stored approximate position</strong> — held only while Location is on. It is
          overwritten rather than accumulated, cleared after 7 days without an update, and deleted
          the moment you switch Location off, turn notifications off, or delete your account.
        </li>
        <li>
          <strong>Rejected or cancelled event submissions</strong> — deleted after 30 days.
        </li>
        <li>
          <strong>Database backups</strong> — encrypted, and deleted after at most 90 days, so data
          you delete ages out of our backups within that time.
        </li>
        <li>
          <strong>Live reports</strong> — shown for 30 minutes and deleted after 24 hours.
        </li>
        <li>
          <strong>Danger reports and the answers to them</strong> — shown for 1 to 6 hours and
          deleted after 30 days, so false reports can be looked into.
        </li>
        <li>
          <strong>Hotspot history</strong> — when a hijacking or robbery report that another driver
          confirmed is deleted after 30 days, a copy of its place (rounded to about 110 metres),
          kind and date is kept for 12 months, with no account or other link to you, so places with
          repeated reports can be shown as hotspots.
        </li>
        <li>
          <strong>Shift check-ins</strong>, with their saved position — deleted 7 days after they
          start.
        </li>
        <li>
          <strong>Trusted contact</strong> — kept until you remove or change them in Safety, or
          delete your account.
        </li>
        <li>
          <strong>Feedback</strong> — deleted after 12 months, or sooner with your account.
        </li>
        <li>
          <strong>Ride reports and event ratings</strong> — kept while your account exists, and
          deleted with it. They are retained rather than expired because their whole purpose is a
          demand history that outlives the individual events.
        </li>
        <li>
          <strong>Organiser profile and listed events</strong> — kept while your account exists. A
          cancelled event comes off drivers&rsquo; maps immediately; past events leave the map about
          a week after they happen.
        </li>
        <li>
          <strong>Plus purchase records</strong> — kept for five years after the purchase, as tax
          law requires, then deleted. If you delete your account sooner, they are unlinked from it.
        </li>
        <li>
          <strong>Diagnostic and crash logs</strong> — retained by Sentry under its own retention
          schedule, which is currently 90 days for errors.
        </li>
      </ul>
      <p>
        Where we have not stated a period, the data is kept for as long as your account exists and
        deleted when you delete it.
      </p>

      <h2 id="security">12. Security</h2>
      <p>
        We use reputable processors, encryption of data in transit, and access controls. Access to
        user data in our database is protected by row-level security. No method of transmission or
        storage is completely secure, but we work continuously to protect your information.
      </p>

      <h2 id="your-rights">13. Your rights under POPIA</h2>
      <p>You have the right to:</p>
      <ul>
        <li>access a copy of the personal information we hold about you;</li>
        <li>correct or update inaccurate information;</li>
        <li>delete your information;</li>
        <li>object to, or restrict, certain processing;</li>
        <li>withdraw consent you've given; and</li>
        <li>lodge a complaint with the Information Regulator (South Africa).</li>
      </ul>
      <p>
        To exercise any of these, contact our Information Officer, {site.informationOfficer}, at{" "}
        <a href={emailLink}>{site.supportEmail}</a>. You can contact the Information Regulator at{" "}
        <a href="mailto:inforeg@inforegulator.org.za">inforeg@inforegulator.org.za</a>.
      </p>

      <h2 id="deletion">14. Deleting your account</h2>
      <p>
        You can permanently delete your account and associated data in-app (
        <strong>Settings → Delete Account</strong>) or by emailing us. Full details are on the{" "}
        <Link to="/delete-account">Account &amp; Data Deletion</Link> page.
      </p>

      <h2 id="children">15. Children</h2>
      <p>
        Phanda is intended for licensed e-hailing drivers and event organisers and is not directed
        at children under 18. We do not knowingly collect personal information from children.
      </p>

      <h2 id="transfers">16. International transfers</h2>
      <p>
        Phanda stores personal information outside South Africa. In particular, our database and
        authentication (Supabase) and our events backend (Render) are hosted in the{" "}
        <strong>European Union (Frankfurt, Germany)</strong>, and other processors named above
        (Google, Expo, Sentry) may process data in further countries. Your information is therefore
        transferred across borders as contemplated by <strong>section 72 of POPIA</strong>. We rely
        on these recipients being bound by laws or agreements that provide protection substantially
        similar to POPIA — the European Union's data protection regime (GDPR) offers a comparable
        standard — and we transfer only the limited data described in this policy. This website is
        hosted by Cyber Circuit on a server in Germany, where our encrypted database backups are
        stored too. Copies of them are stored with GitHub and on Google Drive, which may process
        data in the United States and elsewhere.
      </p>

      <h2 id="changes">17. Changes to this policy</h2>
      <p>
        We may update this policy from time to time. We'll revise the &ldquo;Last updated&rdquo;
        date above and, for material changes, notify you in the app.
      </p>

      <h2 id="contact">18. Contact us</h2>
      <p>
        Responsible party: {site.legalName} (registration number {site.registrationNumber}),{" "}
        {site.registeredAddress}. Information Officer: {site.informationOfficer}. Questions about
        this policy or your data? Email <a href={emailLink}>{site.supportEmail}</a>.
      </p>
    </LegalPage>
  );
}
