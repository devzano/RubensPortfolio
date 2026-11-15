// src/components/Projects/RecipeRealm/Terms.tsx
"use client";

import React from "react";
import Link from "next/link";
import DocShell from "../LegalDocShell";

const LAST_UPDATED = "November 15, 2026";
const SUPPORT_EMAIL = "rmanzano.se@gmail.com";

const h2 = "mb-2 text-lg font-semibold text-slate-100";
const list = "list-disc space-y-2 pl-6 marker:text-sky-400";
const strong = "text-slate-100";
const link = "text-sky-400 underline-offset-4 hover:underline";

export default function Terms() {
  return (
    <DocShell title="Terms of Service" lastUpdated={LAST_UPDATED}>
      <p>
        These terms apply to the RecipeRealm app (&ldquo;Application&rdquo;) for iOS, created by devzano
        (&ldquo;Service Provider&rdquo;, &ldquo;we&rdquo;). RecipeRealm is free with ads and offers an
        optional subscription, RecipeRealm Pro. By downloading or using the Application, you agree to these
        terms and to Apple&rsquo;s{" "}
        <a
          href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"
          target="_blank"
          rel="noreferrer"
          className={link}
        >
          Standard End User License Agreement
        </a>
        . If you do not agree, do not use the Application. Our{" "}
        <Link href="/reciperealm/privacy" className={link}>
          Privacy Policy
        </Link>{" "}
        explains how we handle your information.
      </p>

      <div>
        <h2 className={h2}>1) License &amp; Restrictions</h2>
        <p>
          Unauthorized copying, modification, reverse engineering, translation, or creation of derivative
          works is prohibited. All trademarks, copyrights, database rights, and other intellectual property
          rights in the Application remain the property of the Service Provider.
        </p>
      </div>

      <div>
        <h2 className={h2}>2) Accounts</h2>
        <p>
          Some features, including the community, synced assistant chats and cloud AI features, need a
          RecipeRealm account. You are responsible for keeping your sign-in secure and for activity on your
          account. You can delete your account at any time in the Application.
        </p>
      </div>

      <div>
        <h2 className={h2}>3) Cloud Credits &amp; RecipeRealm Pro</h2>
        <ul className={list}>
          <li>
            <strong className={strong}>Cloud credits.</strong> Cloud AI features use credits: a cloud
            assistant reply or an AI recipe cleanup uses 1 credit, and a food photo uses 2. Answers made on
            your device with Apple Intelligence are free. Each account receives 25 free credits once.
          </li>
          <li>
            <strong className={strong}>RecipeRealm Pro</strong> is an auto-renewing monthly subscription
            that adds 300 cloud credits each billing period. Pro credits are used before free credits, reset
            at the start of each billing period and do not roll over. Credits have no cash value and cannot
            be transferred.
          </li>
          <li>
            Payment is charged to your Apple ID at confirmation of purchase. The subscription renews
            automatically unless it is canceled at least 24 hours before the end of the current period, and
            your account is charged for renewal within 24 hours before the period ends. You can manage or
            cancel it in iOS Settings under your Apple ID &rarr; Subscriptions. Deleting the Application or
            your RecipeRealm account does not cancel it.
          </li>
          <li>Refunds are handled by Apple under its policies.</li>
          <li>
            To keep the service available for everyone, cloud AI features have daily usage limits and may
            be paused temporarily. We may change credit amounts or prices; price changes follow Apple&rsquo;s
            rules for notifying subscribers.
          </li>
        </ul>
      </div>

      <div>
        <h2 className={h2}>4) AI Features</h2>
        <p>
          The Recipe Assistant, food photo recognition and AI recipe cleanup generate content automatically
          using Apple Intelligence or OpenAI. AI answers, recipes and nutrition estimates can be wrong or
          incomplete. Always check ingredients for allergies and dietary needs, follow safe food handling and
          cooking temperatures, and do not rely on the Application for medical or nutritional advice. You
          agree not to use AI features to create harmful or unlawful content.
        </p>
      </div>

      <div>
        <h2 className={h2}>5) Your Content &amp; Community</h2>
        <p>
          You keep ownership of the recipes, photos, posts and comments you create. By posting to the
          community you give us permission to store and display that content to other users in the
          Application. Do not post content that is unlawful, hateful, harassing, sexually explicit, or that
          infringes someone else&rsquo;s rights. We may remove content or suspend accounts that break these
          rules. You can report content to us at{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`} className={link}>
            {SUPPORT_EMAIL}
          </a>
          .
        </p>
      </div>

      <div>
        <h2 className={h2}>6) Third-Party Services</h2>
        <p>The Application relies on third-party services that have their own terms, including:</p>
        <ul className={list}>
          <li>Apple &mdash; iCloud, Sign in with Apple, App Store purchases, Apple Intelligence</li>
          <li>Google &mdash; Firebase, Google Sign-In and AdMob (ads)</li>
          <li>OpenAI &mdash; cloud AI features</li>
          <li>USDA FoodData Central, FatSecret, Edamam and CalorieAPI &mdash; nutrition data</li>
          <li>Spoonacular &mdash; recipe suggestions</li>
        </ul>
      </div>

      <div>
        <h2 className={h2}>7) Connectivity, Data Usage &amp; Charges</h2>
        <p>
          Some functions require an active internet connection. The Service Provider is not responsible for
          lack of Wi-Fi/data or related charges (including roaming). If you are not the bill payer, you
          confirm you have the bill payer&rsquo;s permission to use the Application.
        </p>
      </div>

      <div>
        <h2 className={h2}>8) Data &amp; Device Security</h2>
        <p>
          You are responsible for maintaining the security of your device and access. Jailbreaking your
          device may compromise security and cause the Application to malfunction; such use is at your own
          risk. You are also responsible for keeping your device charged and working.
        </p>
      </div>

      <div>
        <h2 className={h2}>9) Accuracy &amp; Liability</h2>
        <p>
          The Application is provided &ldquo;as is.&rdquo; While the Service Provider strives to keep it
          accurate and up to date, it relies on third-party data and AI services and, to the extent allowed
          by law, is not liable for losses arising from reliance on the Application&rsquo;s functionality or
          content.
        </p>
      </div>

      <div>
        <h2 className={h2}>10) Updates &amp; Termination</h2>
        <p>
          You agree to accept updates when offered. The Service Provider may stop providing the Application
          and terminate its use at any time. Upon termination, your rights end and you must cease use and,
          if necessary, delete the Application from your device.
        </p>
      </div>

      <div>
        <h2 className={h2}>11) Changes to These Terms</h2>
        <p>
          These Terms may be updated periodically. Updates will be posted on this page with a new date.
          Continued use after an update means you accept the updated Terms.
        </p>
      </div>

      <div>
        <h2 className={h2}>12) Contact</h2>
        <p>
          Questions or suggestions about these Terms? Contact{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`} className={link}>
            {SUPPORT_EMAIL}
          </a>
          .
        </p>
      </div>
    </DocShell>
  );
}
