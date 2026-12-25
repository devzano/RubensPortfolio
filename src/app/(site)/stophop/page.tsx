// app/(site)/stophop/page.tsx
"use client";

import React from "react";
import { useRouter } from "next/navigation";

import type { SlideNavProps } from "@/types/types";
import AppImages from "@/constants/images";
import ProjectPage from "@/components/Projects/ProjectsPage";
import ProjectVersionHistory from "@/components/Projects/ProjectVersionHistory";

// MARK: - Screenshots

// import HomeView from "@/components/Projects/StopHop/Screenshots/StopHop_HomeView.png";
// import CreateRouteView from "@/components/Projects/StopHop/Screenshots/StopHop_CreateRouteView.png";
import ReviewRouteView from "@/components/Projects/StopHop/Screenshots/StopHop_ReviewRouteView.jpg";
import ActiveRouteView from "@/components/Projects/StopHop/Screenshots/StopHop_ActiveRouteView.jpg";
// import DriveModeView from "@/components/Projects/StopHop/Screenshots/StopHop_DriveModeView.png";
// import StopDetailView from "@/components/Projects/StopHop/Screenshots/StopHop_StopDetailView.png";
import RouteHistoryView from "@/components/Projects/StopHop/Screenshots/StopHop_RouteHistoryView.jpg";
// import SettingsView from "@/components/Projects/StopHop/Screenshots/StopHop_SettingsView.png";

const screenshots = [
  // HomeView,
  // CreateRouteView,
  ReviewRouteView,
  ActiveRouteView,
  // DriveModeView,
  // StopDetailView,
  RouteHistoryView,
  // SettingsView,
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
    title: "Smarter Deliveries, Simpler Routes",
    description:
      "Introducing StopHop, a delivery route companion designed to help drivers organize stops, navigate efficiently, and track every package from start to finish.",
    items: [
      "Create delivery routes by pasting an entire list of addresses.",
      "Quickly add multiple house numbers along the same street.",
      "Automatically group packages going to the same destination.",
      "Optimize your delivery sequence using Fastest Route.",
      "Keep your preferred delivery order when route optimization is not needed.",
      "Navigate between stops using in-app Drive mode.",
      "Open destinations in your preferred external navigation app.",
      "Track delivery outcomes and instructions for individual packages.",
      "Review completed routes and export delivery records as CSV files.",
      "Keep your delivery records on your device without creating an account.",
    ],
  },
];

// MARK: - Features

const features = [
  <>
    <strong className="text-slate-100">
      Quick Address Entry:
    </strong>{" "}
    Paste an entire address list or enter multiple house numbers
    along the same street to quickly build your delivery route.
  </>,
  <>
    <strong className="text-slate-100">
      Smart Package Grouping:
    </strong>{" "}
    Automatically combine packages going to the same address into
    a single delivery stop while keeping track of each individual
    package.
  </>,
  <>
    <strong className="text-slate-100">
      Intelligent Route Optimization:
    </strong>{" "}
    Use Fastest Route to optimize your delivery sequence or maintain
    your own preferred stop order.
  </>,
  <>
    <strong className="text-slate-100">
      In-App Drive Mode:
    </strong>{" "}
    Navigate between delivery stops with turn-by-turn directions
    and location updates directly within StopHop.
  </>,
  <>
    <strong className="text-slate-100">
      Individual Package Tracking:
    </strong>{" "}
    Record delivery outcomes and notes for every package, even
    when multiple packages share the same destination.
  </>,
  <>
    <strong className="text-slate-100">
      Delivery Instructions:
    </strong>{" "}
    Keep important details such as gate codes, apartment numbers,
    preferred drop-off locations, and delivery notes with your
    stops.
  </>,
  <>
    <strong className="text-slate-100">
      Navigation Integration:
    </strong>{" "}
    Open your next destination in your preferred navigation app
    whenever you want to navigate externally.
  </>,
  <>
    <strong className="text-slate-100">
      Route History &amp; Export:
    </strong>{" "}
    Review completed delivery routes and export delivery records
    as CSV files for personal documentation.
  </>,
  <>
    <strong className="text-slate-100">
      Privacy First:
    </strong>{" "}
    No account, no analytics, and no background location tracking.
    Your routes and delivery records are stored on your device.
  </>,
];

// MARK: - What's New

function WhatsNewSection() {
  return <ProjectVersionHistory versions={versionHistory} />;
}

// MARK: - StopHop Page

export default function StopHopPage({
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
        ActiveRouteView,
        RouteHistoryView,
        // DriveModeView,
      ]}
      showcasePreviewTitle="Every Stop. Every Package."
      showcasePreviewDescription="Plan smarter routes, navigate your stops, and deliver with confidence."

      // MARK: - Project Information

      showArrows={showArrows}
      nextSlide={nextSlide}
      prevSlide={prevSlide}
      appName="StopHop"
      title="StopHop"
      titleLink={
        storeLinks.appStore ||
        storeLinks.googlePlay ||
        undefined
      }
      icon={AppImages.stopHop}
      iconAlt="StopHop app icon"
      subtle={
        <>
          Plan delivery routes, organize packages, and navigate
          every stop through one simple delivery companion.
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
            Deliver smarter with{" "}
            <strong className="text-(--accent)">
              StopHop
            </strong>
            .
          </p>

          <p>
            <strong className="text-(--accent)">
              StopHop
            </strong>{" "}
            is your all-in-one delivery route companion, designed
            for package drivers, postal carriers, independent
            couriers, and anyone managing multiple deliveries
            throughout the day.
          </p>

          <p>
            Turn a list of addresses into an organized delivery
            route, automatically group packages going to the same
            destination, and keep track of every stop from departure
            to completion.
          </p>

          <p>
            Whether you prefer to follow your own delivery sequence
            or optimize your stops using Fastest Route,{" "}
            <strong className="text-(--accent)">
              StopHop
            </strong>{" "}
            helps you stay organized and focused throughout your
            delivery day.
          </p>

          <p>
            Navigate directly within the app, open destinations
            in your preferred navigation app, record individual
            package outcomes, and review your completed delivery
            routes whenever you need them.
          </p>

          <p className="font-semibold text-slate-200">
            Less planning. More delivering.
            <br />
            One route, one stop, and one package at a time.
          </p>

          {/* MARK: - Version History */}

          <WhatsNewSection />

          {/* MARK: - Privacy */}

          <div className="rounded-2xl border border-white/10 bg-black/20 p-4 sm:p-5">
            <h3 className="mb-3 text-lg font-bold text-white">
              Your Routes. Your Data.
            </h3>

            <div className="space-y-3 text-sm leading-7 text-slate-300">
              <p>
                Routes, addresses, packages, and delivery outcomes
                are stored on your phone. StopHop does not require
                an account and does not use analytics.
              </p>

              <p>
                To display stops on the map and provide directions,
                StopHop uses Apple Maps on iPhone and Google Maps
                on Android.
              </p>

              <p>
                Fastest Route sends only the stops&apos; map
                locations, labeled with random numbers, to
                StopHop&apos;s routing service, which uses Google
                Route Optimization to determine the best stop
                order and saves nothing.
              </p>

              <p>
                Drive mode reads your location approximately once
                per second while its screen is open and stops when
                you leave it. StopHop never requests background
                location access and never records where you drive.
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => router.push("/stophop/privacy")}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/10"
              >
                Privacy Policy
              </button>

              <button
                type="button"
                onClick={() => router.push("/stophop/terms")}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/10"
              >
                Terms and Conditions
              </button>
            </div>
          </div>

          <p className="text-sm text-slate-400">
            StopHop is an independent application and is not
            affiliated with Apple, Google, or any delivery carrier.
          </p>
        </div>
      }

      // MARK: - Features

      featureTitle="Everything You Need for a Smarter Delivery Day"
      features={features}

      // MARK: - Built With

      builtWith={[
        {
          src: AppImages.githubLight,
          alt: "GitHub",
          href: "https://github.com/devzano",
        },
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
          src: AppImages.privacyPolicy,
          alt: "Privacy Policy",
          onClick: () => router.push("/stophop/privacy"),
        },
        {
          src: AppImages.termsConditions,
          alt: "Terms and Conditions",
          onClick: () => router.push("/stophop/terms"),
        },
      ]}
    />
  );
}