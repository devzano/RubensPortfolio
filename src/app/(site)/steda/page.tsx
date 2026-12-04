// app/(site)/steda/page.tsx
"use client";

import React from "react";
import { useRouter } from "next/navigation";
import type { SlideNavProps } from "@/types/types";
import AppImages from "@/constants/images";
import ProjectPage from "@/components/Projects/ProjectsPage";
import ProjectVersionHistory from "@/components/Projects/ProjectVersionHistory";

// Screenshots
import OnboardingView from "@/components/Projects/Steda/Screenshots/Steda_OnboardingView.png";
import UsernameOnboardingView from "@/components/Projects/Steda/Screenshots/Steda_UsernameOnboardingView.png";
import HomeView from "@/components/Projects/Steda/Screenshots/Steda_HomeView.png";
import NewHabitView from "@/components/Projects/Steda/Screenshots/Steda_NewHabitView.png";
import CounterCreationView from "@/components/Projects/Steda/Screenshots/Steda_CounterCreationView.png";
import RemindersCreationView from "@/components/Projects/Steda/Screenshots/Steda_RemindersCreationView.png";
import TabOpenProfileView from "@/components/Projects/Steda/Screenshots/Steda_TabOpenProfileView.png";
import MoodView from "@/components/Projects/Steda/Screenshots/Steda_MoodView.png";

const screenshots = [
  OnboardingView,
  UsernameOnboardingView,
  HomeView,
  NewHabitView,
  CounterCreationView,
  RemindersCreationView,
  TabOpenProfileView,
  MoodView,
];

const versionHistory = [
  {
    version: "26.0",
    title: "Counters, Reminders & Daily Motivation",
    description:
      "Stay on track with customizable counters, standalone reminders, daily inspiration, and new widgets designed to keep your progress visible.",
    items: [
      "Create custom counters with personalized names, units, goals, colors, and icons.",
      "Track workouts, water intake, habits, medications, tasks, study sessions, and anything else that matters.",
      "View real-time progress and pace insights, including per-hour tracking.",
      "Start, pause, reset, and manage counter sessions with ease.",
      "Use Home Screen widgets to update counters and view your daily quote and Word of the Day.",
      "Add Steda Today widgets for quick access to habits, reminders, and daily progress.",
      "Create one-time or recurring reminders for medications, appointments, errands, calls, bills, and calendar nudges.",
      "Sync supported reminders with Apple Reminders for a seamless experience.",
      "Receive a daily motivational quote and Word of the Day at a time you choose.",
      "Save your favorite quotes and words in Saved Prompts to revisit anytime.",
    ],
  },
  {
    version: "1.1",
    title: "Achievements & Improvements",
    description:
      "A smaller update focused on improving achievements and overall reliability.",
    items: [
      "Added new and improved achievements.",
      "Improved performance and reliability.",
      "Fixed bugs throughout the app.",
    ],
  },
];

const features = [
  <>
    <strong className="text-slate-100">Flexible Habit Tracking:</strong> Create
    habits that fit your life with daily, weekly, specific-date, and monthly
    schedules.
  </>,
  <>
    <strong className="text-slate-100">Powerful Custom Counters:</strong> Track
    workouts, water, study sessions, tasks, repetitions, medication, and
    personal goals with customizable names, units, colors, icons, and targets.
  </>,
  <>
    <strong className="text-slate-100">Real-Time Pace Insights:</strong> View
    live progress and per-hour tracking insights while managing active counter
    sessions.
  </>,
  <>
    <strong className="text-slate-100">Standalone Reminders:</strong> Create
    one-time or recurring reminders for medications, appointments, errands,
    calls, bills, tasks, and calendar nudges.
  </>,
  <>
    <strong className="text-slate-100">Apple Reminders Support:</strong> Sync
    supported Steda reminders with Apple Reminders, or use Steda notifications
    on their own.
  </>,
  <>
    <strong className="text-slate-100">Daily Mood Check-Ins:</strong> Quickly
    record how you feel and uncover emotional patterns through an interactive
    mood calendar.
  </>,
  <>
    <strong className="text-slate-100">Home &amp; Lock Screen Widgets:</strong>{" "}
    Update counters, view daily content, and keep today’s habits, reminders, and
    progress close at hand.
  </>,
  <>
    <strong className="text-slate-100">Daily Motivation:</strong> Receive a
    motivational quote and Word of the Day at a time you choose, then save your
    favorites in Saved Prompts.
  </>,
  <>
    <strong className="text-slate-100">Visible Progress:</strong> Build streaks,
    reach milestones, complete habits, manage sessions, and watch your
    consistency grow over time.
  </>,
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

  return (
    <ProjectPage
      layoutVariant="showcase"
      platformLabel="iOS"
      heroScreenshots={[HomeView, NewHabitView]}
      showcasePreviewTitle="Build Better Habits, Every Day"
      showcasePreviewDescription="track habits, moods, reminders, and personal progress"
      subtle={
        <>
          Track habits, counters, moods, and reminders through a personal
          progress dashboard.
        </>
      }
      showArrows={showArrows}
      nextSlide={nextSlide}
      prevSlide={prevSlide}
      appName="Steda"
      title="Steda"
      titleLink="https://apps.apple.com/us/app/steda/id6745674975"
      icon={AppImages.steda}
      iconAlt="Steda app icon"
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
          label: "View on the App Store",
          href: "https://apps.apple.com/us/app/steda/id6745674975",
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
          <p className="text-lg text-slate-200">
            Build better routines with{" "}
            <strong className="text-(--accent)">Steda</strong>.
          </p>

          <p>
            <strong className="text-(--accent)">Steda</strong> is your all-in-one space to build better habits, track what
            matters, manage reminders, and stay connected to how you feel each
            day.
          </p>

          <p>
            Whether you’re working toward a goal, improving your mindset,
            remembering important tasks, or simply trying to become more
            consistent, <strong className="text-(--accent)">Steda</strong> keeps your routines clear, motivating, and easy to
            return to.
          </p>

          <p>
            Create flexible habits, track progress with customizable counters,
            schedule standalone reminders, record daily moods, and keep your
            most important information visible through Home Screen and Lock
            Screen widgets.
          </p>

          <p className="font-semibold text-slate-200">
            Build habits that last. Track what matters.
            <br />
            One day, one reminder, one action, and one count at a time.
          </p>

          <WhatsNewSection />
        </div>
      }
      featureTitle="Everything You Need to Stay on Track"
      features={features}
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
          src: AppImages.privacyPolicy,
          alt: "Privacy Policy",
          onClick: () => router.push("/steda/privacy"),
        },
        {
          src: AppImages.termsConditions,
          alt: "Terms and Conditions",
          onClick: () => router.push("/steda/terms"),
        },
      ]}
    />
  );
}
