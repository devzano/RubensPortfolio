"use client";

import React from "react";
import DocShell from "../LegalDocShell";

const LAST_UPDATED = "December 1, 2026";
const SUPPORT_EMAIL = "rmanzano.se@gmail.com";

const linkClass = "text-sky-400 underline-offset-4 hover:underline";

export default function Terms() {
  return (
    <DocShell title="Terms of Service" lastUpdated={LAST_UPDATED}>
      <p>
        These Terms apply to the StopHop mobile application (&ldquo;Application&rdquo;), created by
        devzano (&ldquo;Service Provider&rdquo;). StopHop is an independent delivery route app for
        package drivers, postal carriers, and couriers. By downloading or using the Application,
        you agree to these Terms.
      </p>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">1. Route Guidance Notice</h2>
        <p className="rounded-xl border border-amber-300/30 bg-amber-300/10 p-4 font-semibold text-amber-100">
          YOUR USE OF THIS REAL TIME ROUTE GUIDANCE APPLICATION IS AT YOUR SOLE RISK. LOCATION DATA
          MAY NOT BE ACCURATE.
        </p>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">2. Driving Safety</h2>
        <p>
          You are responsible for driving safely. Always obey traffic laws, road signs, signals, and
          road conditions, even when they differ from StopHop&apos;s directions. Do not look at,
          type into, or operate the Application in a way that distracts you while the vehicle is
          moving. Set up your route and stops before you drive, or pull over first. Directions may
          lead to closed, restricted, private, unsafe, or unsuitable roads; use your own judgment
          and do not follow a direction that seems unsafe or illegal.
        </p>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">
          3. License and Permitted Use
        </h2>
        <p>
          The Service Provider grants you a limited, non-transferable, non-exclusive license to use
          StopHop on devices you own or control, to plan and record your own deliveries, subject to
          these Terms, applicable app store rules, and the terms of the map services described
          below.
        </p>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">
          4. Map Data, Routes, and Estimates
        </h2>
        <p>
          Map locations, address suggestions, stop order, road directions, distances, drive times,
          and arrival times come from third-party map services and may be incomplete, out of date,
          or wrong. A stop may be placed away from its real entrance, Fastest Route may not be the
          fastest in real traffic, and arrival detection depends on your device&apos;s GPS. Check
          addresses and stops yourself before relying on them. StopHop does not replace your
          employer&apos;s or carrier&apos;s instructions, scanners, or records.
        </p>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">
          5. Apple Maps and Google Maps
        </h2>
        <p>
          On iPhone, StopHop uses Apple Maps for maps, address lookup, and directions, subject to
          the{" "}
          <a
            href="https://www.apple.com/legal/internet-services/maps/"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Apple Maps terms
          </a>
          . On Android, StopHop uses Google Maps for maps, address lookup, and directions, and on
          both platforms Fastest Route uses Google Route Optimization.
        </p>
        <p className="mt-3">
          By using features powered by Google Maps, you agree to be bound by the{" "}
          <a
            href="https://maps.google.com/help/terms_maps/"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Google Maps/Google Earth Additional Terms of Service
          </a>{" "}
          and the{" "}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Google Privacy Policy
          </a>
          . StopHop is not affiliated with, endorsed by, or sponsored by Apple or Google.
        </p>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">6. Your Responsibilities</h2>
        <p>
          You are responsible for the addresses, names, tracking numbers, and notes you enter, for
          having the right to use them, and for following your employer&apos;s or carrier&apos;s
          rules about customer information. You are also responsible for keeping your device
          secure and for where you share any CSV exports.
        </p>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">7. Privacy and Data</h2>
        <p>
          Your use of StopHop is also governed by the{" "}
          <a href="/stophop/privacy" className={linkClass}>
            StopHop Privacy Policy
          </a>
          . Your routes are stored on your device, and you can delete them in the Application at
          any time.
        </p>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">8. Restrictions</h2>
        <p>
          You may not copy, modify, reverse engineer, decompile, resell, redistribute, abuse, or
          interfere with the Application or StopHop&apos;s service except where permitted by law.
          You may not use StopHop to violate applicable law, to copy or extract map data in bulk,
          to send automated or excessive requests, or to misuse Apple, Google, Firebase, or app
          store services.
        </p>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">
          9. Availability, Updates, and Termination
        </h2>
        <p>
          Address lookup, directions, and Fastest Route need an internet connection and depend on
          Apple, Google, and StopHop&apos;s service. They may be unavailable, limited, or delayed
          at times. The Service Provider may update, modify, limit, suspend, or discontinue
          features at any time, and may restrict access to StopHop&apos;s service if you violate
          these Terms. You may stop using StopHop at any time by deleting the Application.
        </p>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">10. Disclaimer</h2>
        <p>
          StopHop is provided &ldquo;AS IS&rdquo; and &ldquo;AS AVAILABLE.&rdquo; To the maximum
          extent permitted by law, the Service Provider makes no warranty that the Application, its
          map data, or its directions will be accurate, uninterrupted, error-free, or suitable for
          any particular vehicle, route, or delivery.
        </p>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">
          11. Limitation of Liability
        </h2>
        <p>
          To the maximum extent permitted by law, the Service Provider is not liable for indirect,
          incidental, consequential, special, or exemplary damages, or for accidents, injuries,
          property damage, traffic violations, fines, missed or late deliveries, lost packages,
          lost wages, data loss, or device issues arising from your use of, or inability to use,
          the Application.
        </p>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">12. Apple App Store Terms</h2>
        <p>If you downloaded StopHop from the Apple App Store, the following also applies:</p>
        <ul className="list-disc space-y-2 pl-6 marker:text-sky-400">
          <li>
            These Terms are between you and the Service Provider only, not Apple. The Service
            Provider, not Apple, is solely responsible for the Application and its content.
          </li>
          <li>
            Your license is limited to using the Application on Apple-branded products you own or
            control, as permitted by the Usage Rules in the{" "}
            <a
              href="https://www.apple.com/legal/internet-services/itunes/"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              Apple Media Services Terms and Conditions
            </a>
            , except that it may also be used by other accounts linked to the purchaser through
            Family Sharing.
          </li>
          <li>
            Apple has no obligation to provide maintenance or support for the Application.
          </li>
          <li>
            If the Application fails to conform to any applicable warranty, you may notify Apple,
            and Apple will refund the purchase price, if any. To the maximum extent permitted by
            law, Apple has no other warranty obligation for the Application.
          </li>
          <li>
            The Service Provider, not Apple, is responsible for addressing any claims relating to
            the Application, including product liability claims, claims that it fails to meet a
            legal or regulatory requirement, and consumer protection, privacy, or similar claims.
          </li>
          <li>
            If a third party claims that the Application infringes their intellectual property
            rights, the Service Provider, not Apple, is responsible for investigating, defending,
            settling, and discharging that claim.
          </li>
          <li>
            You represent that you are not located in a country subject to a U.S. Government
            embargo or designated as a &ldquo;terrorist supporting&rdquo; country, and that you are
            not on any U.S. Government list of prohibited or restricted parties.
          </li>
          <li>You must comply with any third-party terms that apply when using the Application.</li>
          <li>
            Apple and its subsidiaries are third-party beneficiaries of these Terms and may enforce
            them against you once you accept them.
          </li>
        </ul>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">
          13. Changes to These Terms
        </h2>
        <p>
          These Terms may be updated from time to time. Updates will be posted on this page with a
          revised &ldquo;Last updated&rdquo; date. Continued use of StopHop after an update means
          you accept the revised Terms.
        </p>
      </div>

      <div>
        <h2 className="mb-2 text-lg font-semibold text-slate-100">14. Contact</h2>
        <p>
          Questions, complaints, or claims about StopHop? Contact devzano at{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`} className={linkClass}>
            {SUPPORT_EMAIL}
          </a>
          .
        </p>
      </div>
    </DocShell>
  );
}
