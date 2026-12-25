// app/(site)/yieldlens/page.tsx
"use client";

import React from "react";
import { useRouter } from "next/navigation";

import type { SlideNavProps } from "@/types/types";
import AppImages from "@/constants/images";
import ProjectPage from "@/components/Projects/ProjectsPage";
import ProjectVersionHistory from "@/components/Projects/ProjectVersionHistory";

// MARK: - Screenshots

// import OnboardingView from "@/components/Projects/YieldLens/Screenshots/YieldLens_OnboardingView.png";
import HomeView from "@/components/Projects/YieldLens/Screenshots/YieldLens_HomeView.jpg";
import ReportsView from "@/components/Projects/YieldLens/Screenshots/YieldLens_ReportsView.jpg";
// import AppsView from "@/components/Projects/YieldLens/Screenshots/YieldLens_AppsView.png";
import AppDetailsView from "@/components/Projects/YieldLens/Screenshots/YieldLens_AppDetailsView.jpg";
// import AdUnitsView from "@/components/Projects/YieldLens/Screenshots/YieldLens_AdUnitsView.png";
import MediationView from "@/components/Projects/YieldLens/Screenshots/YieldLens_MediationView.jpg";
import SettingsView from "@/components/Projects/YieldLens/Screenshots/YieldLens_SettingsView.jpg";

const screenshots = [
  // OnboardingView,
  HomeView,
  ReportsView,
  // AppsView,
  AppDetailsView,
  // AdUnitsView,
  MediationView,
  SettingsView,
];

// MARK: - Store Links

const storeLinks = {
  appStore: "",
  googlePlay: "",
};

// MARK: - Version History

const versionHistory = [
  {
    version: "26.0",
    title: "Your Ad Revenue, In Focus",
    description:
      "Introducing YieldLens, a dedicated reporting and setup companion for Google AdMob publishers, designed to make advertising performance easier to understand and manage.",
    items: [
      "Securely connect your Google AdMob account through Google authorization.",
      "Review estimated earnings and key advertising performance metrics.",
      "Explore network and mediation performance reports.",
      "Track impressions, clicks, eCPM, CTR, and match rate.",
      "Browse your registered AdMob apps and ad units.",
      "Review publisher and advertising inventory details.",
      "Optionally create new AdMob apps and ad units.",
      "Export advertising performance reports as CSV files.",
      "Save preferred report filters locally for convenient access.",
      "Manage, disconnect, or delete your connected account.",
    ],
  },
];

// MARK: - Features

const features = [
  <>
    <strong className="text-slate-100">
      Advertising Revenue Insights:
    </strong>{" "}
    Review estimated earnings and gain a clearer understanding of
    your app monetization performance.
  </>,
  <>
    <strong className="text-slate-100">
      Detailed Performance Reporting:
    </strong>{" "}
    Explore AdMob network and mediation reports to better understand
    how your advertising inventory performs.
  </>,
  <>
    <strong className="text-slate-100">
      Essential Advertising Metrics:
    </strong>{" "}
    Monitor estimated earnings, impressions, clicks, eCPM, CTR,
    and match rate from one focused experience.
  </>,
  <>
    <strong className="text-slate-100">
      App Inventory:
    </strong>{" "}
    Browse your registered AdMob apps and review their associated
    publisher and advertising inventory details.
  </>,
  <>
    <strong className="text-slate-100">
      Ad Unit Management:
    </strong>{" "}
    Explore existing ad units and optionally create new AdMob apps
    and ad units using authorized setup tools.
  </>,
  <>
    <strong className="text-slate-100">
      Mediation Performance:
    </strong>{" "}
    Review mediation reporting to gain greater visibility into
    your advertising performance across supported sources.
  </>,
  <>
    <strong className="text-slate-100">
      Report Filters &amp; CSV Exports:
    </strong>{" "}
    Save preferred report filters locally and export advertising
    performance reports for further analysis or personal records.
  </>,
  <>
    <strong className="text-slate-100">
      Secure Google Authorization:
    </strong>{" "}
    Connect your AdMob account through Google authorization with
    permissions limited to supported reporting and optional
    setup functionality.
  </>,
  <>
    <strong className="text-slate-100">
      Account Controls:
    </strong>{" "}
    Stay in control of your connected account with the ability
    to disconnect or delete it at any time.
  </>,
];

// MARK: - What's New

function WhatsNewSection() {
  return <ProjectVersionHistory versions={versionHistory} />;
}

// MARK: - YieldLens Page

export default function YieldLensPage({
  showArrows = false,
  nextSlide,
  prevSlide,
}: SlideNavProps) {
  const router = useRouter();

  return (
    <ProjectPage
      layoutVariant="showcase"
      platformLabel="iOS + Android"

      // MARK: - Hero Showcase

      heroScreenshots={[
        HomeView,
        ReportsView,
      ]}
      showcasePreviewTitle="Your Ad Revenue, In Focus"
      showcasePreviewDescription="Track earnings, explore performance, and manage your advertising inventory."

      // MARK: - Project Information

      showArrows={showArrows}
      nextSlide={nextSlide}
      prevSlide={prevSlide}
      appName="YieldLens"
      title="YieldLens"
      titleLink={
        storeLinks.appStore ||
        storeLinks.googlePlay ||
        undefined
      }
      icon={AppImages.yieldlens}
      iconAlt="YieldLens app icon"
      subtle={
        <>
          Track AdMob earnings, explore advertising performance,
          and manage your apps and ad units through one focused
          publisher dashboard.
        </>
      }

      // MARK: - Screenshot Gallery

      screenshots={screenshots}
      screenshotProps={{
        variant: "app",
        aspect: "9/19",
        cols: {
          mobile: 2,
          desktop: 4,
        },
        deferUntilMounted: true,
        sizes:
          "(max-width: 768px) 45vw, (max-width: 1024px) 25vw, 240px",
      }}

      // MARK: - Actions

      actions={({ openFeedback }) => [
        ...(storeLinks.appStore
          ? [
              {
                label: "View on the App Store",
                href: storeLinks.appStore,
                variant: "primary" as const,
              },
            ]
          : []),

        ...(storeLinks.googlePlay
          ? [
              {
                label: "Get it on Google Play",
                href: storeLinks.googlePlay,
                variant: "primary" as const,
              },
            ]
          : []),

        {
          label: "Send Feedback",
          onClick: openFeedback,
          variant: "secondary",
        },
      ]}

      // MARK: - Description

      description={
        <div className="space-y-4 leading-relaxed">
          <p className="text-lg text-slate-200">
            See the bigger picture with{" "}
            <strong className="text-(--accent)">
              YieldLens
            </strong>
            .
          </p>

          <p>
            <strong className="text-(--accent)">
              YieldLens
            </strong>{" "}
            is a dedicated reporting and setup companion designed
            for app developers and publishers who want a clearer
            understanding of their Google AdMob advertising
            performance.
          </p>

          <p>
            Bring your estimated earnings, advertising metrics,
            app inventory, ad units, and mediation reports
            together in one focused experience. Spend less time
            navigating between reports and more time understanding
            how your apps perform.
          </p>

          <p>
            Whether you manage a single application or an entire
            portfolio,{" "}
            <strong className="text-(--accent)">
              YieldLens
            </strong>{" "}
            helps you stay informed about your advertising
            performance through accessible reporting, essential
            metrics, and organized inventory details.
          </p>

          <p>
            Explore network and mediation reports, review your
            registered apps and ad units, save your preferred
            report filters, and export performance data as CSV
            files whenever you need to take a closer look.
          </p>

          <p className="font-semibold text-slate-200">
            Understand your performance. See what matters.
            <br />
            Your apps, your revenue, your insights.
          </p>

          {/* MARK: - Version History */}

          <WhatsNewSection />

          {/* MARK: - Google Account Access */}

          <div className="rounded-2xl border border-white/10 bg-black/20 p-4 sm:p-5">
            <h3 className="mb-3 text-lg font-bold text-white">
              Your Account. Your Control.
            </h3>

            <div className="space-y-3 text-sm leading-7 text-slate-300">
              <p>
                YieldLens connects to your Google AdMob account
                through Google authorization, allowing you to
                access your own publisher information and
                advertising performance reports.
              </p>

              <p>
                YieldLens requests basic Google profile information
                and the{" "}
                <code className="rounded bg-black/30 px-1.5 py-0.5 text-(--accent-light)">
                  admob.readonly
                </code>{" "}
                scope to display publisher details, app inventory,
                ad units, and advertising reports.
              </p>

              <p>
                Optional setup tools request the{" "}
                <code className="rounded bg-black/30 px-1.5 py-0.5 text-(--accent-light)">
                  admob.monetization
                </code>{" "}
                scope only when you choose to create an AdMob app
                or ad unit.
              </p>

              <p>
                YieldLens does not manage payments, advertising
                campaigns, account ownership, or unrelated Google
                services.
              </p>

              <p>
                You remain in control of your connected account
                and can disconnect or delete it at any time.
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => router.push("/yieldlens/privacy")}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/10"
              >
                Privacy Policy
              </button>

              <button
                type="button"
                onClick={() => router.push("/yieldlens/terms")}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/10"
              >
                Terms and Conditions
              </button>
            </div>
          </div>

          {/* MARK: - Disclaimer */}

          <p className="text-sm text-slate-400">
            YieldLens is an independent application and is not
            affiliated with, endorsed by, or sponsored by Google.
            Google and AdMob are trademarks of their respective
            owners.
          </p>
        </div>
      }

      // MARK: - Features

      featureTitle="Everything You Need to Understand Your Ad Performance"
      features={features}

      // MARK: - Built With

      builtWith={[
        {
          src: AppImages.expo,
          alt: "Expo",
          href: "https://expo.dev/",
        },
        {
          src: AppImages.reactnative,
          alt: "React Native",
          href: "https://reactnative.dev/",
        },
        {
          src: AppImages.firebase,
          alt: "Firebase",
          href: "https://firebase.google.com/",
        },
        {
          src: AppImages.privacyPolicy,
          alt: "Privacy Policy",
          onClick: () => router.push("/yieldlens/privacy"),
        },
        {
          src: AppImages.termsConditions,
          alt: "Terms and Conditions",
          onClick: () => router.push("/yieldlens/terms"),
        },
      ]}
    />
  );
}