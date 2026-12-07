"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { BarChart3, Database, FileDown, ShieldCheck } from "lucide-react";
import type { SlideNavProps } from "@/types/types";
import AppImages from "@/constants/images";
import ProjectPage from "@/components/Projects/ProjectsPage";

const previewFeatures = [
  { icon: BarChart3, label: "Revenue reporting" },
  { icon: Database, label: "Apps and ad units" },
  { icon: ShieldCheck, label: "Secure Google access" },
  { icon: FileDown, label: "CSV report export" },
];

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
      showcasePreviewTitle="AdMob Reporting and Setup"
      showcasePreviewDescription="Independent app. Not affiliated with Google."
      showcasePreview={
        <div className="grid gap-3 sm:grid-cols-2">
          {previewFeatures.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex min-h-28 flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm font-semibold text-slate-200"
            >
              <Icon className="text-(--accent)" aria-hidden="true" size={24} />
              <span>{label}</span>
            </div>
          ))}
        </div>
      }
      subtle={
        <>
          A reporting and setup companion for publishers who want a clearer
          view of Google AdMob earnings, inventory, mediation performance,
          apps, and ad units.
        </>
      }
      showArrows={showArrows}
      nextSlide={nextSlide}
      prevSlide={prevSlide}
      appName="YieldLens"
      title="YieldLens"
      icon={AppImages.yieldlens}
      iconAlt="YieldLens app icon"
      screenshots={[]}
      actions={({ openFeedback }) => [
        {
          label: "Privacy Policy",
          href: "/yieldlens/privacy",
          variant: "primary",
        },
        {
          label: "Terms",
          href: "/yieldlens/terms",
          variant: "secondary",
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
            <strong className="text-(--accent)">YieldLens</strong> gives app
            publishers one focused place to review AdMob earnings, inventory,
            mediation performance, apps, and ad units.
          </p>
          <p>
            It requests basic Google profile information and the{" "}
            <code className="rounded bg-black/30 px-1.5 py-0.5 text-(--accent-light)">
              admob.readonly
            </code>{" "}
            scope so connected users can view their own publisher details and
            reports. Optional setup tools use the{" "}
            <code className="rounded bg-black/30 px-1.5 py-0.5 text-(--accent-light)">
              admob.monetization
            </code>{" "}
            scope only when a user creates an AdMob app or ad unit.
          </p>
          <p>
            YieldLens does not manage payments, campaigns, account ownership,
            or unrelated Google services.
          </p>
        </div>
      }
      features={[
        <><strong className="text-slate-100">Secure connection:</strong> Connect a Google AdMob account through Google authorization.</>,
        <><strong className="text-slate-100">Inventory:</strong> Review publisher, app, and ad-unit details.</>,
        <><strong className="text-slate-100">Reporting:</strong> Explore network and mediation performance.</>,
        <><strong className="text-slate-100">Core metrics:</strong> Track estimated earnings, impressions, clicks, eCPM, CTR, and match rate.</>,
        <><strong className="text-slate-100">Setup tools:</strong> Optionally create AdMob apps and ad units.</>,
        <><strong className="text-slate-100">Exports:</strong> Export CSV reports and save report filters locally.</>,
        <><strong className="text-slate-100">Account controls:</strong> Disconnect or delete the connected account at any time.</>,
      ]}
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
          src: AppImages.termsConditions,
          alt: "Terms",
          onClick: () => router.push("/yieldlens/terms"),
        },
        {
          src: AppImages.privacyPolicy,
          alt: "Privacy",
          onClick: () => router.push("/yieldlens/privacy"),
        },
      ]}
    />
  );
}
