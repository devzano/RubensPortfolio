// src/components/Projects/StopHop/Privacy.tsx
"use client";

import React from "react";
import DocShell from "../LegalDocShell";

const LAST_UPDATED = "December 1, 2026";
const SUPPORT_EMAIL = "rmanzano.se@gmail.com";

const linkClass = "text-sky-400 underline-offset-4 hover:underline";

export default function Privacy() {
  return (
    <DocShell title="Privacy Policy" lastUpdated={LAST_UPDATED}>
      <p>
        This Privacy Policy applies to the StopHop mobile application (&ldquo;Application&rdquo;)
        created by devzano (&ldquo;Service Provider&rdquo;). StopHop helps package drivers, postal
        carriers, and couriers turn address lists into delivery stops, order them, drive to each
        stop with in-app directions, and record the outcome of every package. StopHop has no
        account, no advertising, and no analytics.
      </p>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">
          1. Information Stored on Your Device
        </h2>
        <p>
          The information you enter stays in a local database on your phone. The Service Provider
          does not keep a copy of it on a server. This includes:
        </p>
        <ul className="list-disc space-y-2 pl-6 marker:text-sky-400">
          <li>Routes, stops, addresses, apartment or unit numbers, and stop order</li>
          <li>Packages, tracking numbers, delivery outcomes, and notes</li>
          <li>Saved locations, such as a usual starting point</li>
          <li>Map locations found for each address, and a cache of address lookups</li>
          <li>App settings and preferences</li>
        </ul>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">
          2. Address Lookup and Suggestions
        </h2>
        <p>
          To place a stop on the map, StopHop sends its street address, without the apartment or
          unit, to a map service. As you type an address, StopHop also suggests matching addresses
          near you.
        </p>
        <ul className="list-disc space-y-2 pl-6 marker:text-sky-400">
          <li>
            <span className="font-semibold text-slate-100">On iPhone</span>, lookups and
            suggestions come from Apple Maps.
          </li>
          <li>
            <span className="font-semibold text-slate-100">On Android</span>, the address, or what
            you&apos;ve typed so far with your approximate location, goes to StopHop&apos;s service,
            which asks Google Maps for the match. The service doesn&apos;t save or log addresses or
            what you type.
          </li>
        </ul>
        <p className="mt-3">
          Map locations that come from Google are removed from your device after 30 days, as
          Google&apos;s terms require. StopHop looks them up again if you reuse the route.
        </p>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">3. Location and Drive Mode</h2>
        <p>
          With your permission, StopHop uses your location while the Application is open to show
          you on the map, measure the distance to stops, get directions to the next stop, guide you
          turn by turn in Drive mode, and tell you when you&apos;ve arrived.
        </p>
        <p className="mt-3">
          Drive mode reads your position about once a second while its screen is open. It stops
          when you leave Drive mode or the Application goes to the background. StopHop does not
          request background location and does not record where you drive.
        </p>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">4. Road Directions</h2>
        <p>
          To draw the road to the next stop and give turn-by-turn directions, StopHop sends your
          current location and the next stop&apos;s map location to a map service: Apple Maps on
          iPhone, or Google Maps through StopHop&apos;s service on Android. StopHop asks again only
          after you&apos;ve moved a good distance, or in Drive mode when you leave the route.
          StopHop&apos;s service doesn&apos;t save either location.
        </p>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">5. Fastest Route</h2>
        <p>
          When you choose Fastest Route, StopHop sends the stops&apos; map locations and your
          starting point to StopHop&apos;s service, which asks Google Route Optimization for the
          best order and drive times. Stops are labeled with random numbers. Addresses, unit
          numbers, names, notes, and package details are never sent. The service remembers an
          answer for two minutes so the same request isn&apos;t planned twice, then forgets it.
          Keeping your own order sends nothing.
        </p>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">
          6. StopHop&apos;s Service and App Check
        </h2>
        <p>
          StopHop&apos;s service runs on Google Cloud and only passes requests to Google Maps
          Platform. It keeps no database of users, routes, or addresses. Its logs contain counts
          and timings, such as how many stops were planned, never addresses or locations. Your IP
          address is used briefly in memory to limit abuse, and Google Cloud keeps standard request
          records for security and operations.
        </p>
        <p className="mt-3">
          To make sure requests come from the real Application, StopHop uses Firebase App Check,
          which relies on Apple App Attest on iPhone and Google Play Integrity on Android. These
          services check your device and app install and give StopHop a short-lived token. The
          service checks the token and logs only whether it was valid.
        </p>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">
          7. Navigation Apps and Exports
        </h2>
        <ul className="list-disc space-y-2 pl-6 marker:text-sky-400">
          <li>
            When you open a stop in another navigation app, its address or map location is passed
            to that app, and that app&apos;s own privacy policy applies.
          </li>
          <li>
            CSV exports contain addresses and tracking numbers. They&apos;re created only when you
            export, and you decide where to share them.
          </li>
        </ul>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">8. Sharing and Disclosure</h2>
        <p>
          StopHop does not sell your information or use it for advertising. Information leaves your
          device only as described above, to these services:
        </p>
        <ul className="list-disc space-y-2 pl-6 marker:text-sky-400">
          <li>
            Apple Maps and App Attest, under the{" "}
            <a
              href="https://www.apple.com/legal/privacy/"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              Apple Privacy Policy
            </a>
          </li>
          <li>
            Google Maps Platform, Google Cloud, Firebase, and Play Integrity, under the{" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              Google Privacy Policy
            </a>
          </li>
        </ul>
        <p className="mt-3">
          The Service Provider may also disclose information when required by law, or to protect
          users and the service from fraud or abuse.
        </p>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">9. Your Controls</h2>
        <p>Because your data lives on your device, you control it directly:</p>
        <ul className="list-disc space-y-2 pl-6 marker:text-sky-400">
          <li>Delete a route to remove its stops, packages, and history</li>
          <li>
            Use Settings &rarr; Data to delete all completed routes, clear the address cache, or
            reset preferences
          </li>
          <li>Turn off location access for StopHop in your device settings at any time</li>
          <li>Uninstall the Application to remove everything it stored</li>
          <li>
            Contact{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`} className={linkClass}>
              {SUPPORT_EMAIL}
            </a>{" "}
            with any privacy question
          </li>
        </ul>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">10. Children&apos;s Privacy</h2>
        <p>
          StopHop is a work tool for drivers and is not intended for children under 13. The
          Service Provider does not knowingly collect personal information from children under 13.
          If you believe a child has provided personal information, contact us so we can help
          remove it.
        </p>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">
          11. Changes to this Policy
        </h2>
        <p>
          We may update this Privacy Policy from time to time. Updates will be posted on this page
          with a revised &ldquo;Last updated&rdquo; date. Continued use of StopHop after an update
          means you accept the revised Policy.
        </p>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">12. Contact Us</h2>
        <p>
          Questions about this Privacy Policy or how StopHop handles data? Contact{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`} className={linkClass}>
            {SUPPORT_EMAIL}
          </a>
          .
        </p>
      </div>
    </DocShell>
  );
}
