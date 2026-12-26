// Copied verbatim from the app (PeakDrive/data/faqs.ts) so the website's Help/FAQ
// stays identical to what drivers see in-app. Keep the two in sync.
//
// "Verbatim" is load-bearing and was not honoured before: this file had drifted
// to 7 entries against the app's 14, with every shared answer rewritten. It is
// also published as FAQPage JSON-LD from the Support page, so a stale answer
// here is stale structured data served to Google. Re-synced 2026-11-06.
//
// The app is the source of truth. Edit there, then copy the whole array across —
// do not edit answers here.

export interface Faq {
  id: number;
  question: string;
  answer: string;
}

export const faqs: Faq[] = [
  {
    id: 1,
    question: "How does Phanda work?",
    answer:
      "We track events across your city and work out when each one lets out. That moment — a stadium emptying, a flight landing, a club closing — is when a crowd needs rides all at once. The map shows you where those moments are about to happen so you can already be there, instead of driving towards a crowd that's gone by the time you arrive.",
  },
  {
    id: 2,
    question: "Why can't I see any busy circles on the map?",
    answer:
      "A circle only appears during an event's busy window, which grows with how busy it's expected to be: from 10 minutes before a quiet event ends until 20 minutes after, up to 30 minutes before and an hour after for a very busy one. No busy window lasts longer than 90 minutes. If nothing is showing, nothing is in that window right now. Drag the events sheet up from the bottom to see what's coming later today, with each event's busy window. Airport and cruise arrivals are off until you switch them on with the filter button at the top of the map.",
  },
  {
    id: 3,
    question: "What do the circle's colour and size mean?",
    answer:
      "Colour is expected demand — yellow is low, orange medium, deep orange high, red very high. Size is the actual ground the crowd covers, measured from the venue: an airport's circle is genuinely wide, a small bar's is tight. The circle also shrinks as the busy window passes, so what you see is how much of it is left.",
  },
  {
    id: 28,
    question: "What are the small clock pins on the map?",
    answer:
      'Events whose organiser says when they start but not when they finish. Phanda never guesses a finish, so their cards say "until late" and they have no busy circle, no alert about them ending, no "I\'m going" and no verdict. You still see the start time and how big a crowd to expect: the ring uses the same colours as the circles. You choose whether to see them when you first use Phanda, and you can change it in Settings → Events with no finish time. They leave the map at 06:00 the next morning. If the organiser gives a finish time later, the event becomes a normal one.',
  },
  {
    id: 4,
    question: 'What does "I\'m going" do?',
    answer:
      "It adds you to the count on that event, and every other driver sees it. That's deliberate. If twelve drivers have already said they're heading to one venue, you're joining a queue — and you'll usually do better at the quieter event three kilometres away. About 30 minutes before the busy window starts, we send you a reminder in place of the alert an hour before it ends, even if your alert settings would skip that event. If that event's date, time or place changes, or it's taken off the map, we send you a message too. Quiet hours still apply. Tap it again to remove yourself.",
  },
  {
    id: 5,
    question: "When do event alerts arrive?",
    answer:
      "There are three, and you can switch any of them off under Settings → Alert preferences, where you also choose how busy an event has to be. The first comes an hour before an event starts, because people need rides there too. The second comes an hour before it ends, so you have time to move. Both reach you anywhere in your area. The third comes as it gets busy, 15 to 30 minutes before the end (earlier for busier events), and only if you're already close by: within 3 km of a small event, 5 km of a medium one, 10 km of a big one and 15 km of the biggest. That one needs Location switched on, and Phanda needs to have seen where you are in the last hour: opening Phanda does that, and so does Safety while driving. Phanda Plus adds one more, 90 minutes before the end. Events that start or end around the same time within 5 km of each other share one alert that lists them, and ones further apart each get their own.",
  },
  {
    id: 6,
    question: "I'm getting too many alerts.",
    answer:
      'Settings → Alert preferences. Under "How busy it has to be", pick a higher level to hear only about busier events. New accounts start on Medium and up, and Everything adds the quiet ones. Deselect the categories you never work. Airport and cruise arrival alerts are off until you tick them there. Changes take effect immediately.',
  },
  {
    id: 7,
    question: "Why does the app ask how busy it was?",
    answer:
      'Because our estimate for a venue is only a guess until a driver who was there tells us otherwise. The questions appear about two hours after an event you said you were going to ends, never during the busy window. They show in the events sheet and on the event\'s details, and you can always tap "Not now". Answers feed back into how busy we expect that venue to be next time, so the map gets more accurate the more drivers answer.',
  },
  {
    id: 8,
    question: "Can I add an event that's missing?",
    answer:
      "Event organisers and the Phanda team add events. If you know of one that's missing, use Email Support at the bottom of this screen with its name, venue, date and times, and we'll check it and add it. If you organise events yourself, you can list them: see \"I organise events. Can I list them?\"",
  },
  {
    id: 9,
    question: "How do I report an event that's wrong or isn't real?",
    answer:
      "Use Email Support at the bottom of this screen, with the event's name and what's wrong. We check it and fix it or take it off the map.",
  },
  {
    id: 10,
    question: "How do I know if an event is worth it?",
    answer:
      "Open the event's details. Phanda weighs the crowd, what drivers found there before, how many are going, the weather and the drive, and says Worth it, Maybe or Probably skip, with the reasons. With Phanda Plus you see it for every event. Without Plus, tap \"Watch a short ad to see it\", and that event's verdict stays open until its busy window is over. It's a guide, not a promise.",
  },
  {
    id: 11,
    question: "Which areas does Phanda cover?",
    answer:
      "All of KwaZulu-Natal — Durban, Pietermaritzburg, Richards Bay, Newcastle, the South Coast and everywhere in between. You choose what you see: tap the filter on the map, pick your location or a town, and how far to look (10 km up to all of KZN). Your alerts follow the same choice. Johannesburg, Cape Town and Pretoria are coming soon; you'll see them in the menu, marked as such, until they go live.",
  },
  {
    id: 12,
    question: "Why does the app need my location?",
    answer:
      "For three things: centring the map on you, sending the alert as an event gets busy only when you're close by, rather than to the whole city, and warning you about danger near you. We store an approximate position only, we never sell it, and switching Location off in Settings deletes what we've stored straight away. If you pin an event when submitting it, that pin is saved with the event so other drivers can find it.",
  },
  {
    id: 13,
    question: "Can I see the tips again?",
    answer:
      "Settings → Show tips again. That replays the short walkthrough on each screen the next time you open it.",
  },
  {
    id: 14,
    question: "How do I delete my account?",
    answer:
      "Menu → Settings → Delete Account. You'll be asked to confirm, and then your account and everything associated with it is permanently deleted, in line with POPIA. If you pay for Plus every month, cancel it in Google Play first: Google bills the subscription, so deleting your account doesn't stop the charge.",
  },
  {
    id: 15,
    question: "What are the dots on the map?",
    answer:
      "Live reports from other drivers: an orange flame means someone said it's busy there now, a grey moon means it's dead. Tap Report on the map to add yours — it shows for 30 minutes with an approximate spot and never your name, and your first three reports a day each earn an hour without ads.",
  },
  {
    id: 16,
    question: "How do invite codes work?",
    answer:
      "Your code is on your Profile. When a new driver enters it in their first 14 days, they get a day of Phanda Plus straight away, and you get one when they open Phanda again on another day (up to 10 a month for you).",
  },
  {
    id: 17,
    question: "Who can see my shifts and earnings?",
    answer:
      "Nobody but you. The shift log is stored only on your phone and is never sent to Phanda. Logging out or uninstalling the app deletes it.",
  },
  {
    id: 18,
    question: "Where do rain alerts come from?",
    answer:
      "From the MET Norway weather forecast for the part of KwaZulu-Natal your map is set to (Durban, Pietermaritzburg, Richards Bay, Newcastle, Ladysmith or Port Shepstone, whichever is nearest). You get at most one a day, a few hours before rain is due. Turn it off in Alert preferences.",
  },
  {
    id: 19,
    question: "I organise events. Can I list them?",
    answer:
      "Yes. Choose 'I organise events' when you sign up, or switch in Settings. Fill in your organiser profile and we'll verify you once. Type an event in, or pick screenshots of your posters or listings: we read the details for you, and you check them and fix anything wrong before you submit. You can add a link to the event's page or tickets, which drivers can open from the event's details. Each event you submit is checked online and goes live on drivers' maps as soon as it's confirmed. If we can't confirm it, we review it first. You can change times or cancel, and drivers who said they're going get a message. Drivers only see your organisation name.",
  },
  {
    id: 20,
    question: "Can I use Phanda offline?",
    answer:
      "Yes, while you have Phanda Plus or ad-free time. The map, events and your settings open from the last time you were online, and changes like 'I'm going' send when you're back online. Live reports, adding events and buying Plus need a connection. When your Plus and ad-free time have both run out, Phanda needs a connection again.",
  },
  {
    id: 21,
    question: "What's free, and what does Phanda Plus add?",
    answer:
      "Free for everyone: the live map with busy circles, the events list with each event's details, the alerts an hour before an event starts, an hour before it ends and as it gets busy, live reports, the SOS button and danger reports, and your shift log with this week's totals and best hours. Plus adds the shift planner, a worth-it verdict on every event (without Plus, a short ad shows it for one event), earnings insights, a 90-minute alert, quiet hours and a distance limit for alerts, offline use and no ads. New drivers get their first week of Plus free, and each driver you invite adds a day.",
  },
  {
    id: 22,
    question: "How do I see more about an event?",
    answer:
      "Tap an event's name, or Details, in the events sheet. In the shift planner, press and hold a busy window. Tapping an event alert opens them too. You'll see what the event is, when it starts and finishes, the busy window, the venue and address, how busy drivers found the venue before, how many drivers are going, and a link to the event's own page when its organiser added one. The verdict, Worth it, Maybe or Probably skip, with the reasons behind it, shows for every event with Phanda Plus, or for one event after a short ad. Plus also shows what your own shifts earned during busy windows there. Without Plus or ad-free time, a small ad shows at the bottom of the details.",
  },
  {
    id: 23,
    question: "How do I warn other drivers about danger?",
    answer:
      "Pull over first. Tap Report on the map, then Report danger, and pick a hijacking, robbery, accident, heavy traffic, blocked road, protest or other danger. It marks where you are, without your name, for 6 hours for a hijacking or robbery, 2 hours for an accident, 1 hour for heavy traffic and 3 hours for the rest. Other drivers can tap it and say it's still there or not. Once another driver confirms it, drivers within 3 km get a warning, even in quiet hours (turn it off in Alert preferences). Reports that more drivers dispute disappear. Reports come from drivers and aren't checked by Phanda, so if you're in danger, call for help first.",
  },
  {
    id: 24,
    question: "What does the SOS button do?",
    answer:
      "The red SOS button on the map opens your phone app ready to call the police (10111), 112 or an ambulance (10177). It can also send someone a map link to where you are, through any app you choose. If you've added a trusted contact in Safety, one tap opens a text to them with the link and then opens your phone app ready to call them; texts need airtime but no data. You can also send the link to them on WhatsApp. Phanda never calls anyone for you and doesn't keep your location from it. It's free for everyone.",
  },
  {
    id: 26,
    question: "What are the red hotspot circles on the map?",
    answer:
      "Places where hijackings or robberies keep happening. Some are places e-hailing drivers in KZN told us they avoid, which we check and add one by one; tapping the pin shows where a hotspot comes from. Others appear on their own where drivers confirmed hijackings or robberies within about 500 m on 3 or more days in the last 90, so report them: tap Report on the map, then Report danger. When you enter one while Phanda is open, or at any time with Safety while driving on, you get a warning, at most once per place every 6 hours, even in quiet hours. Turn it off in Alert preferences, under Hotspot warnings. Hotspots are a guide, not a guarantee, so stay alert everywhere. They're free for everyone.",
  },
  {
    id: 27,
    question: "What is Safety while driving?",
    answer:
      "A switch in Safety that lets Phanda use your location in the background, even when the app is closed, for three things: a warning when you drive into a hijacking hotspot, warnings about danger other drivers confirm within 3 km of you, and the alert as an event near you gets busy. It's off until you turn it on, and a notification shows the whole time it's running. Your position is rounded to about 1 km before it leaves your phone, and Phanda keeps one position for your phone, never a trail. Turn it off in Safety at any time; switching Location off or signing out turns it off too. Some phones stop apps in the background to save battery, so the setup screen shows how to keep it running. It's free for everyone.",
  },
  {
    id: 25,
    question: "How do I pay for Phanda Plus?",
    answer:
      "Open Phanda Plus from the menu in the Phanda app from Google Play. Pay once for a day, week or month, or subscribe monthly. A pass doesn't renew. The subscription renews every month until you cancel it in Google Play, under Payments & subscriptions, and after cancelling you keep Plus until the end of the month you paid for. Google Play takes the payment and shows the price first, so Phanda never sees your card. Refunds go through Google Play.",
  },
];

export default faqs;
