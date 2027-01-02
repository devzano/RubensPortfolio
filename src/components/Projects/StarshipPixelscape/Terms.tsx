// src/components/Projects/StarshipPixelscape/Terms.tsx
"use client";

import React from "react";
import DocShell from "../LegalDocShell";

const LAST_UPDATED = "December 26, 2026";
const SUPPORT_EMAIL = "rmanzano.se@gmail.com";

export default function Terms() {
  return (
    <DocShell title="Terms of Service" lastUpdated={LAST_UPDATED}>
      <p>
        These Terms apply to the Starship Pixelscape app for iPhone, iPad, Apple Watch and Android
        (&ldquo;Application&rdquo;), provided by devzano (&ldquo;Service Provider&rdquo;). The Application
        is free to download, shows ads, and offers optional purchases. By downloading or using the
        Application, you agree to these Terms. If you do not agree, do not use the Application.
      </p>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">1) License &amp; Restrictions</h2>
        <p>
          Unauthorized copying, modification, reverse engineering, translation, or creation of derivative
          works is prohibited. All trademarks, copyrights, database rights, and other intellectual property
          rights remain the property of the Service Provider.
        </p>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">2) Purchases &amp; Ads</h2>
        <p>
          The Application offers optional one-time purchases, including tips and an ad-free option. The
          price is shown before you buy, and tips are voluntary. Payments, refunds, and restored purchases
          are handled by the Apple App Store or Google Play under their own terms. Purchases and progress
          do not carry over between Apple and Android devices.
        </p>
        <p className="mt-2">
          Some ads are optional and give an in-game reward for watching. Rewards have no cash value.
        </p>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">3) Privacy</h2>
        <p>
          The Application uses some information to run the leaderboard, online play, notifications,
          purchases, and ads. The{" "}
          <a
            href="/starship-pixelscape/privacy"
            className="text-sky-400 underline-offset-4 hover:underline"
          >
            Privacy Policy
          </a>{" "}
          explains what is collected, who receives it, and how to have it deleted.
        </p>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">
          4) Leaderboard, Usernames &amp; Online Play
        </h2>
        <p>
          Your username and scores can be seen by other players. Do not use a username that is offensive,
          impersonates someone else, or contains personal information. Do not cheat, send false scores, or
          disrupt online matches or the servers. The Service Provider may change or remove usernames and
          scores, or limit access to online features, when these rules are broken.
        </p>
        <p className="mt-2">
          Online features may be interrupted, changed, or ended at any time.
        </p>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">
          5) Connectivity, Data Usage &amp; Charges
        </h2>
        <p>
          Some functions may require an internet connection. The Service Provider is not responsible for
          connectivity issues or any data/roaming charges incurred. If you are not the bill payer, you
          confirm you have the bill payer’s permission to use the Application.
        </p>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">6) Device Responsibility</h2>
        <p>
          You are responsible for the security and proper functioning of your device. Jailbreaking/rooting
          may compromise security and cause the Application to malfunction; such use is at your own risk.
        </p>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">7) Accuracy &amp; Liability</h2>
        <p>
          The Service Provider strives to keep the Application accurate and up-to-date but relies on third
          parties for certain platform information. The Service Provider is not liable for losses (direct or
          indirect) arising from reliance on the Application’s functionality or content.
        </p>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">8) Updates &amp; Termination</h2>
        <p>
          The Service Provider may modify the Application or its features at any time. You agree to accept
          updates when offered. The Service Provider may discontinue the Application at any time. Upon
          termination, your rights end and you must cease use and, if necessary, delete the Application
          from your device.
        </p>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">9) Changes to These Terms</h2>
        <p>
          These Terms may be updated periodically. Updates will be posted here and/or in-app. Continued use
          constitutes acceptance of the updated Terms.
        </p>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">10) Contact</h2>
        <p>
          Questions or suggestions about these Terms? Email{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="text-sky-400 underline-offset-4 hover:underline">
            {SUPPORT_EMAIL}
          </a>
          .
        </p>
      </div>
    </DocShell>
  );
}