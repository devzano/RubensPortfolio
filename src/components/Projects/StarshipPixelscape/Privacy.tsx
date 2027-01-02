// src/components/Projects/StarshipPixelscape/Privacy.tsx
"use client";

import React from "react";
import DocShell from "../LegalDocShell";

const LAST_UPDATED = "December 26, 2026";
const SUPPORT_EMAIL = "rmanzano.se@gmail.com";

const LINK_CLASS = "text-sky-400 underline-offset-4 hover:underline";

function PolicyLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
      {children}
    </a>
  );
}

function SupportEmail() {
  return (
    <a href={`mailto:${SUPPORT_EMAIL}`} className={LINK_CLASS}>
      {SUPPORT_EMAIL}
    </a>
  );
}

export default function Privacy() {
  return (
    <DocShell title="Privacy Policy" lastUpdated={LAST_UPDATED}>
      <p>
        This Privacy Policy applies to the Starship Pixelscape app for iPhone, iPad, Apple Watch and
        Android (&ldquo;Application&rdquo;), created by devzano (&ldquo;Service Provider,&rdquo;
        &ldquo;we&rdquo;). The Application is free to download, shows ads, and offers optional
        purchases. It is provided &ldquo;AS IS.&rdquo;
      </p>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">1) Information We Collect</h2>
        <p>
          You do not need to create an account with us, and we do not ask for your real name, phone
          number, contacts, photos, or precise location. The Application uses the following information:
        </p>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          <li>
            <strong className="text-slate-100">Leaderboard:</strong> your username, your best scores, and
            the dates you set them, stored with an identifier. On iPhone and iPad this is an identifier
            Apple provides for our apps on your device. On Android it is a random identifier created by the
            Application. Scores are sent when you finish a round that counts toward the leaderboard.
          </li>
          <li>
            <strong className="text-slate-100">Online play:</strong> your pilot name, chosen ship and gear,
            room code, and what you do during the match. This is used to run the match and is not saved to
            a database by us.
          </li>
          <li>
            <strong className="text-slate-100">Notifications:</strong> daily reminders are scheduled on your
            device. On iPhone and iPad, we may also store a notification token with your username and the
            same Apple identifier, so that messages can be delivered to your device.
          </li>
          <li>
            <strong className="text-slate-100">Purchases:</strong> payments are handled by Apple or Google.
            We receive confirmation of what was bought, but never your card or bank details.
          </li>
          <li>
            <strong className="text-slate-100">Connection details:</strong> services the Application connects
            to receive technical information such as your IP address and device type.
          </li>
          <li>
            <strong className="text-slate-100">Messages to us:</strong> if you email us, we receive your
            email address and whatever you include.
          </li>
        </ul>
        <p className="mt-2">
          Your settings, statistics, and achievements are kept on your device. They may be included in your
          device&rsquo;s own backups, and achievements are shared with Game Center or Google Play Games if
          you sign in. If you use the music controls, song information is only used on your device and is
          not sent to us.
        </p>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">2) What Others Can See</h2>
        <p>
          Your username, best score, and its date can appear on the leaderboard, which is shared by all
          players on iPhone, iPad, and Android. Your username may also appear in other players&rsquo;
          reminders if you hold the top score. People you play with online can see your pilot name. On
          iPhone and iPad, your username may come from your Game Center nickname. Please do not use your
          real name or other personal information as a username.
        </p>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">3) Advertising</h2>
        <p>
          The Application shows ads through Google AdMob. Google and its advertising partners may collect
          and use information such as your IP address, approximate location based on it, device and
          advertising identifiers, how you interact with ads, and diagnostic information. They use it to
          show and measure ads, which may be personalized, and to prevent fraud. Learn{" "}
          <PolicyLink href="https://policies.google.com/technologies/partner-sites">
            how Google uses information from apps that use its services
          </PolicyLink>
          .
        </p>
        <p className="mt-2">Your choices:</p>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          <li>
            On Android, you can reset or delete your advertising ID in your device&rsquo;s privacy settings.
          </li>
          <li>
            On iPhone and iPad, the Application does not ask for permission to track you across other
            companies&rsquo; apps and websites, so it does not have access to Apple&rsquo;s advertising
            identifier.
          </li>
          <li>
            Where the Application shows a consent message about ads, you can make your choice there. If
            &ldquo;Ad Privacy&rdquo; appears in the settings, you can change that choice at any time.
          </li>
        </ul>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">4) How We Use Information</h2>
        <p>
          We use this information to run the leaderboard and online matches, send notifications, provide
          purchases, show ads that support the Application, keep the services working and secure, and answer
          your messages. We do not sell your information for money, and we do not include a separate
          analytics service in the Application.
        </p>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">5) Services We Rely On</h2>
        <p>These companies process information under their own privacy policies:</p>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          <li>
            <PolicyLink href="https://policies.google.com/privacy">Google</PolicyLink>: AdMob (ads),
            Firebase (leaderboard and notifications), Google Play (purchases), and Google Play Games
          </li>
          <li>
            <PolicyLink href="https://www.apple.com/legal/privacy/">Apple</PolicyLink>: App Store
            (purchases), Game Center, and notifications
          </li>
          <li>
            <PolicyLink href="https://render.com/privacy">Render</PolicyLink>: hosting for online matches
          </li>
        </ul>
        <p className="mt-2">
          These services may process information in countries other than yours. We may also disclose
          information if required by law, to protect rights or safety, or to investigate fraud.
        </p>
      </div>

      <div id="delete-data">
        <h2 className="mb-2 text-lg font-semibold text-slate-100">6) Keeping &amp; Deleting Your Data</h2>
        <p>
          Leaderboard entries and notification tokens are kept until they are deleted. Uninstalling the
          Application removes the information stored on your device, but{" "}
          <strong className="text-slate-100">does not</strong> remove your leaderboard entry.
        </p>
        <p className="mt-2">
          To have your leaderboard entry, notification token, or emails to us deleted, email{" "}
          <SupportEmail /> with the subject &ldquo;Delete my Starship Pixelscape data.&rdquo; Include your
          username, your best score, and whether you play on iPhone, iPad, or Android so we can find the
          right entry. We may ask a question to confirm it is yours.
        </p>
        <p className="mt-2">
          Depending on where you live, you may also have the right to see, correct, or object to the use of
          your information, to withdraw consent, or to complain to your local data protection authority. You
          can contact us at the same address.
        </p>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">7) Children&rsquo;s Privacy</h2>
        <p>
          The Application is not directed to children under 13, and we do not knowingly collect personal
          information from them. If you believe a child has provided personal information, please contact us
          so we can delete it promptly.
        </p>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">8) Security</h2>
        <p>
          Information is sent to the leaderboard and online services over encrypted connections. We take
          reasonable measures to protect it, but no method of sending or storing information is completely
          secure.
        </p>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">9) Changes to this Policy</h2>
        <p>
          We may update this Policy from time to time. Updates will be posted here with a new date.
        </p>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">10) Contact</h2>
        <p>
          Questions about this Policy? Email devzano at <SupportEmail />.
        </p>
      </div>
    </DocShell>
  );
}
