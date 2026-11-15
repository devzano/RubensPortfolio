// src/components/Projects/RecipeRealm/Privacy.tsx
"use client";

import React from "react";
import DocShell from "../LegalDocShell";

const LAST_UPDATED = "November 15, 2026";
const SUPPORT_EMAIL = "rmanzano.se@gmail.com";

const h2 = "mb-2 text-lg font-semibold text-slate-100";
const list = "list-disc space-y-2 pl-6 marker:text-sky-400";
const strong = "text-slate-100";
const link = "text-sky-400 underline-offset-4 hover:underline";

function Mail() {
  return (
    <a href={`mailto:${SUPPORT_EMAIL}`} className={link}>
      {SUPPORT_EMAIL}
    </a>
  );
}

export default function Privacy() {
  return (
    <DocShell title="Privacy Policy" lastUpdated={LAST_UPDATED}>
      <p>
        This Privacy Policy explains how the RecipeRealm iOS app (&ldquo;Application&rdquo;), created by
        devzano (&ldquo;we&rdquo;, &ldquo;us&rdquo;), collects, uses and shares information. RecipeRealm
        is free with ads and offers an optional subscription, RecipeRealm Pro. We do not sell your
        personal information.
      </p>

      <div>
        <h2 className={h2}>1) Information You Keep on Your Device and in iCloud</h2>
        <p>
          Your recipes, recipe books, meal plans, grocery lists, pantry, kitchen items and calorie logs
          are stored on your device and synced through your own private iCloud account using Apple&rsquo;s
          CloudKit. We cannot see this data. When you share a recipe book with someone through iCloud,
          Apple makes it available to the people you invite.
        </p>
      </div>

      <div>
        <h2 className={h2}>2) Information We Collect</h2>
        <ul className={list}>
          <li>
            <strong className={strong}>Account information (optional):</strong> if you create a
            RecipeRealm account, we store your name, email address, username, profile photo and the
            sign-in method you used (Sign in with Apple, Google or email). You can use most of the
            Application without an account.
          </li>
          <li>
            <strong className={strong}>Community content:</strong> posts, photos, comments and your
            public profile, which other RecipeRealm users can see.
          </li>
          <li>
            <strong className={strong}>Recipe Assistant chats:</strong> when you are signed in, your
            assistant conversations are saved to your account so they sync across your devices. When
            you are signed out, they stay on your device.
          </li>
          <li>
            <strong className={strong}>AI requests:</strong> the messages, recipes, kitchen summary and
            photos you send to the cloud assistant. See section 3.
          </li>
          <li>
            <strong className={strong}>Purchases and credits:</strong> Apple processes all payments; we
            never see your payment details. To activate RecipeRealm Pro we receive the subscription&rsquo;s
            transaction ID, product, purchase and expiration dates and refund status from Apple. We keep
            your cloud credit balance and daily usage counts.
          </li>
          <li>
            <strong className={strong}>Shared recipe links:</strong> when you share a recipe as a link,
            we store a copy of that recipe so anyone with the link can open it until the link expires.
          </li>
          <li>
            <strong className={strong}>Device and technical data:</strong> a push notification token
            (if you allow notifications), an App Check attestation that confirms requests come from the
            genuine app, a random install identifier, and your IP address, which our service providers
            process when the Application connects to them.
          </li>
          <li>
            <strong className={strong}>Support messages:</strong> what you send us through the feedback
            form, including the email address you want us to reply to.
          </li>
        </ul>
        <p className="mt-3">
          The camera and photo library are used only for photos you choose (for example a food photo or
          a recipe image). Face ID, if you turn it on, is handled entirely by iOS; we never receive your
          biometric data. The Application does not collect precise location and does not track you
          across other companies&rsquo; apps or websites.
        </p>
      </div>

      <div>
        <h2 className={h2}>3) AI Features and OpenAI</h2>
        <p>
          The Recipe Assistant answers on your device with Apple Intelligence when it is available; those
          answers never leave your device. When Apple Intelligence cannot answer, and for food photo
          recognition and AI recipe cleanup, the Application sends your request through our servers to{" "}
          <strong className={strong}>OpenAI</strong>, a third-party AI provider. The Application asks for
          your permission before the first time it does this.
        </p>
        <p className="mt-3">What can be sent to OpenAI:</p>
        <ul className={list}>
          <li>Your messages and the recent conversation</li>
          <li>The recipe you are asking about</li>
          <li>
            With &ldquo;Use My Kitchen&rdquo; turned on: your pantry, recipe names, grocery list and meal
            plan (you can turn this off at any time in the assistant)
          </li>
          <li>Food photos you choose to identify</li>
          <li>Recipes you clean up with AI</li>
        </ul>
        <p className="mt-3">
          Your name, email address and account details are not sent to OpenAI. OpenAI processes this data
          to return an answer and, under its API terms, does not use it to train its models; it may keep
          it for a limited time to monitor for abuse. See{" "}
          <a href="https://openai.com/policies/privacy-policy" target="_blank" rel="noreferrer" className={link}>
            OpenAI&rsquo;s Privacy Policy
          </a>
          . Our servers do not keep the content of your AI requests; they keep only usage counts used for
          credits and daily limits.
        </p>
      </div>

      <div>
        <h2 className={h2}>4) How We Use Information</h2>
        <ul className={list}>
          <li>To provide the Application&rsquo;s features, including sync, community and AI features</li>
          <li>To manage your account, cloud credits and RecipeRealm Pro subscription</li>
          <li>To prevent fraud and abuse, such as enforcing daily usage limits</li>
          <li>To send notifications you have allowed and important notices about your account</li>
          <li>To answer your support requests</li>
        </ul>
      </div>

      <div>
        <h2 className={h2}>5) Service Providers</h2>
        <p>
          We use the following services to run the Application. Each receives only the information it needs
          and has its own privacy policy:
        </p>
        <ul className={list}>
          <li>
            <strong className={strong}>Apple</strong> &mdash; iCloud and CloudKit sync, Sign in with Apple,
            App Store purchases, on-device Apple Intelligence
          </li>
          <li>
            <strong className={strong}>Google Firebase</strong> &mdash; accounts, database, file storage,
            server functions, push notifications and App Check
          </li>
          <li>
            <strong className={strong}>Google Sign-In</strong> &mdash; signing in with Google
          </li>
          <li>
            <strong className={strong}>Google AdMob</strong> &mdash; ads. AdMob may use your IP address
            and device information to show ads and estimate approximate location.
          </li>
          <li>
            <strong className={strong}>OpenAI</strong> &mdash; cloud AI features (see section 3)
          </li>
          <li>
            <strong className={strong}>USDA FoodData Central, FatSecret, Edamam and CalorieAPI</strong>{" "}
            &mdash; nutrition lookups; they receive only the food name being looked up
          </li>
          <li>
            <strong className={strong}>Spoonacular</strong> &mdash; recipe suggestions; no personal data
            is sent
          </li>
          <li>
            <strong className={strong}>Resend</strong> &mdash; delivers support messages to us
          </li>
        </ul>
      </div>

      <div>
        <h2 className={h2}>6) Disclosure of Information</h2>
        <p>Apart from the providers above and content you choose to make public, we may disclose information:</p>
        <ul className={list}>
          <li>As required by law (for example a subpoena or similar legal process)</li>
          <li>To protect rights and safety, investigate fraud, or respond to government requests</li>
        </ul>
      </div>

      <div>
        <h2 className={h2}>7) Data Retention and Deletion</h2>
        <p>
          Data on your device and in iCloud stays under your control; deleting it in the Application or
          from iCloud removes it. You can delete your RecipeRealm account at any time from your profile in
          the Application. This deletes your profile, posts and post photos, synced assistant chats and
          your sign-in. Comments you left on other people&rsquo;s posts may remain unless you delete them
          first.
        </p>
        <p className="mt-3">
          We keep a minimal record of your credit balance and subscription transaction IDs, which contain
          no recipes or messages, as long as needed to handle billing, refunds and abuse prevention.
          Deleting your account does not cancel a RecipeRealm Pro subscription; cancel it in iOS Settings
          under your Apple ID &rarr; Subscriptions. For any other deletion request, email <Mail />.
        </p>
      </div>

      <div>
        <h2 className={h2}>8) Your Choices</h2>
        <ul className={list}>
          <li>Use the Application without an account</li>
          <li>Turn off &ldquo;Use My Kitchen&rdquo; so your kitchen summary is not shared with the assistant</li>
          <li>Decline the AI data-sharing request, which keeps cloud AI features off</li>
          <li>Turn notifications, camera and photo access on or off in iOS Settings</li>
        </ul>
      </div>

      <div>
        <h2 className={h2}>9) Children&rsquo;s Privacy</h2>
        <p>
          The Application is not intended for children under 13, and we do not knowingly collect personal
          information from them. If you believe a child has provided such information, contact us so we
          can delete it promptly.
        </p>
      </div>

      <div>
        <h2 className={h2}>10) Security and Location of Processing</h2>
        <p>
          We use reasonable physical, electronic and procedural safeguards, including encrypted connections
          and access controls on our servers. Our servers and most of our providers
          process data in the United States.
        </p>
      </div>

      <div>
        <h2 className={h2}>11) Changes to this Privacy Policy</h2>
        <p>
          We may update this Policy. Updates will be posted on this page with a new date, and significant
          changes, such as sharing new kinds of data with AI providers, will also be shown in the
          Application.
        </p>
      </div>

      <div>
        <h2 className={h2}>12) Contact</h2>
        <p>
          Questions about this Privacy Policy? Contact <Mail />.
        </p>
      </div>
    </DocShell>
  );
}
