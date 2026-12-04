// src/app/(site)/autoarchive/page.tsx
"use client";

import React from "react";
import { useRouter } from "next/navigation";
import type { SlideNavProps } from "@/types/types";
import AppImages from "@/constants/images";
import ProjectPage from "@/components/Projects/ProjectsPage";
import ProjectVersionHistory from "@/components/Projects/ProjectVersionHistory";

// Screenshots
import OnboardingView from "@/components/Projects/AutoArchive/Screenshots/AutoArchive_OnboardingView.png";
import OnboardingAddVehicleView from "@/components/Projects/AutoArchive/Screenshots/AutoArchive_OnboardingView_AddVehicle.png";
import HomeView from "@/components/Projects/AutoArchive/Screenshots/AutoArchive_HomeView.png";
import NearbyFuel from "@/components/Projects/AutoArchive/Screenshots/AutoArchive_NearbyFuel.png";
import TripCenterView from "@/components/Projects/AutoArchive/Screenshots/AutoArchive_TripCenter.png";
import NewVehicleView from "@/components/Projects/AutoArchive/Screenshots/AutoArchive_NewVehicleView.png";
import VehicleDetailsView from "@/components/Projects/AutoArchive/Screenshots/AutoArchive_VehicleDetailsView.png";
import ServiceLogView from "@/components/Projects/AutoArchive/Screenshots/AutoArchive_ServiceLogView.png";

const versionHistory = [
  {
    version: "26.0",
    title: "26.0 Update",
    items: [
      "Added nearby EV charging station support alongside fuel stations.",
      "Added fuel receipt import and OCR improvements for faster fuel log entry.",
      "Added crowd fuel price reporting and community fuel profile settings.",
      "Added smarter trip tracking with trip drafts and review flows.",
      "Added document vault support for storing vehicle records in one place.",
      "Added automatic reminders for registration, inspection, and insurance expirations.",
      "Improved vehicle analytics with better oil life, battery age, brake, and fuel economy visibility.",
      "Improved exports and reporting for a cleaner vehicle history.",
      "Expanded CarPlay support and in-vehicle trip and fuel experiences.",
      "Refined onboarding, dark appearance, and the overall app interface.",
    ],
  },
  {
    version: "1.1",
    title: "1.1 Update",
    items: [
      "Vehicle profiles with VIN lookup for make, model, and year.",
      "Service records with cost, mileage, notes, and multiple photo attachments.",
      "Registration, insurance, inspection, oil life, fluids, tires, and battery tracking.",
      "Part number storage for filters, tires, brakes, and more.",
      "Compatible parts search based on vehicle details.",
      "Custom tags, notes, and maintenance reminders.",
    ],
  },
];

function WhatsNewSection() {
  return <ProjectVersionHistory versions={versionHistory} />;
}

export default function Page({
  showArrows = false,
  nextSlide,
  prevSlide,
}: SlideNavProps) {
  const router = useRouter();

  const screenshots = [
    OnboardingView,
    OnboardingAddVehicleView,
    HomeView,
    NearbyFuel,
    TripCenterView,
    NewVehicleView,
    VehicleDetailsView,
    ServiceLogView,
  ];

  return (
    <ProjectPage
      layoutVariant="showcase"
      platformLabel="iOS"
      heroScreenshots={[HomeView, VehicleDetailsView]}
      showcasePreviewTitle="Your Garage, Digitized"
      showcasePreviewDescription="manage vehicles, service history, and essential documents"
      subtle={
        <>
          Your vehicle&apos;s digital logbook for service, fuel, trips,
          reminders, and important records.
        </>
      }
      showArrows={showArrows}
      nextSlide={nextSlide}
      prevSlide={prevSlide}
      appName="AutoArchive"
      title="AutoArchive"
      titleLink="https://apps.apple.com/us/app/autoarchive/id6744589503"
      icon={AppImages.autoArchive}
      iconAlt="AutoArchive app icon"
      screenshots={screenshots}
      screenshotProps={{
        variant: "app",
        aspect: "9/19",
        cols: { mobile: 2, desktop: 4 },
        deferUntilMounted: true,
        sizes: "(max-width: 768px) 45vw, (max-width: 1024px) 25vw, 240px",
      }}
      actions={({ openFeedback }) => [
        {
          label: "Apple Store",
          href: "https://apps.apple.com/us/app/autoarchive/id6744589503",
          variant: "primary",
        },
        {
          label: "Send Feedback",
          onClick: openFeedback,
          variant: "secondary",
        },
      ]}
      description={
        <div className="space-y-4 leading-relaxed">
          <p>
            <strong className="text-(--accent)">AutoArchive</strong>: Your
            Vehicle’s Digital Logbook
          </p>

          <p>
            Stay in control of your vehicle with{" "}
            <strong className="text-(--accent)">AutoArchive</strong>, the
            all-in-one app for service records, fuel logs, trip tracking,
            reminders, documents, and important vehicle details. Whether you
            track one car or manage a small fleet,{" "}
            <strong className="text-(--accent)">AutoArchive</strong> keeps
            everything organized, searchable, and easy to review.
          </p>

          <p>
            From oil changes and tire rotations to fuel receipts, nearby fuel
            prices, trip drafts, part numbers, and renewal dates,{" "}
            <strong className="text-(--accent)">AutoArchive</strong> helps you
            keep a complete digital history for every vehicle in one place.
          </p>

          <p>
            <strong className="text-(--accent)">AutoArchive</strong> helps
            replace scattered notes, paper receipts, and glovebox clutter with
            one organized digital record for your vehicle.
          </p>

          <WhatsNewSection />
        </div>
      }
      featureTitle="Features"
      features={[
        <>
          <strong className="text-slate-100">Vehicle Profiles:</strong> Create
          detailed vehicle profiles with VIN lookup to quickly populate make,
          model, and year.
        </>,
        <>
          <strong className="text-slate-100">Service History:</strong> Log
          service records with cost, mileage, notes, and multiple photo
          attachments.
        </>,
        <>
          <strong className="text-slate-100">Fuel Tracking:</strong> Track fuel
          fill-ups, fuel costs, mileage, and receipt details.
        </>,
        <>
          <strong className="text-slate-100">Smart Receipt Scanning:</strong>{" "}
          Import and scan fuel receipts with OCR to automatically extract useful
          fuel log information.
        </>,
        <>
          <strong className="text-slate-100">
            Nearby Fuel &amp; EV Charging:
          </strong>{" "}
          Discover nearby fuel and EV charging stations on an interactive map.
        </>,
        <>
          <strong className="text-slate-100">Community Fuel Prices:</strong>{" "}
          View station details, report fuel prices, and help keep community
          pricing up to date.
        </>,
        <>
          <strong className="text-slate-100">Smart Trip Tracking:</strong> Track
          trips automatically or manually, review trip drafts, and keep your
          trip history organized.
        </>,
        <>
          <strong className="text-slate-100">Saved Places:</strong> Save Home,
          Work, and custom locations to support smarter trip detection and
          tracking.
        </>,
        <>
          <strong className="text-slate-100">
            Vehicle Health &amp; Insights:
          </strong>{" "}
          Monitor registration, insurance, inspection, oil life, fluid levels,
          tire pressure, battery age, brake condition, and fuel economy.
        </>,
        <>
          <strong className="text-slate-100">Parts Management:</strong> Store
          part numbers for filters, tires, brakes, batteries, and more. Search
          for compatible parts based on your vehicle.
        </>,
        <>
          <strong className="text-slate-100">Document Vault:</strong> Store
          important vehicle documents and records in one organized place.
        </>,
        <>
          <strong className="text-slate-100">Reports &amp; Exports:</strong>{" "}
          Export vehicle records and maintenance history for easier
          recordkeeping and sharing.
        </>,
        <>
          <strong className="text-slate-100">Smart Reminders:</strong> Stay
          ahead of maintenance, renewals, and vehicle tasks with customizable
          reminders and automatic expiration alerts.
        </>,
        <>
          <strong className="text-slate-100">Apple CarPlay:</strong> Access key
          driving, trip tracking, and fuel-related experiences directly from
          your vehicle.
        </>,
      ]}
      builtWith={[
        {
          src: AppImages.githubLight,
          alt: "GitHub",
          href: "https://github.com/devzano",
        },
        {
          src: AppImages.xcode,
          alt: "Xcode",
          href: "https://developer.apple.com/xcode/",
        },
        {
          src: AppImages.swiftui,
          alt: "SwiftUI",
          href: "https://developer.apple.com/xcode/swiftui/",
        },
        {
          src: AppImages.termsConditions,
          alt: "Terms",
          onClick: () => router.push("/autoarchive/terms"),
        },
        {
          src: AppImages.privacyPolicy,
          alt: "Privacy",
          onClick: () => router.push("/autoarchive/privacy"),
        },
      ]}
    />
  );
}
