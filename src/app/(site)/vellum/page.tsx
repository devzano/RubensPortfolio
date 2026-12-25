"use client";

import React from "react";
import type { SlideNavProps } from "@/types/types";
import AppImages from "@/constants/images";
import ProjectPage from "@/components/Projects/ProjectsPage";
import ProjectVersionHistory from "@/components/Projects/ProjectVersionHistory";

// MARK: - Screenshots

// import OnboardingView from "@/components/Projects/Vellum/Screenshots/Vellum_OnboardingView.png";
import HomeView from "@/components/Projects/Vellum/Screenshots/Vellum_HomeView.jpeg";
// import ExploreView from "@/components/Projects/Vellum/Screenshots/Vellum_ExploreView.png";
// import PlaceDetailsView from "@/components/Projects/Vellum/Screenshots/Vellum_PlaceDetailsView.png";
import TripDetailsView from "@/components/Projects/Vellum/Screenshots/Vellum_TripDetailsView.jpeg";
// import ItineraryView from "@/components/Projects/Vellum/Screenshots/Vellum_ItineraryView.png";
import GlobeView from "@/components/Projects/Vellum/Screenshots/Vellum_GlobeView.jpeg";
// import ProfileView from "@/components/Projects/Vellum/Screenshots/Vellum_ProfileView.png";

const screenshots = [
  // OnboardingView,
  HomeView,
  // ExploreView,
  // PlaceDetailsView,
  TripDetailsView,
  // ItineraryView,
  GlobeView,
  // ProfileView,
];

// MARK: - Store Links

const storeLinks = {
  appStore: "",
  googlePlay: "",
};

// MARK: - Version History

const versionHistory = [
  {
    version: "1.0",
    title: "Every Journey Begins Somewhere",
    description:
      "Introducing Vellum, your personal and collaborative travel atlas for discovering destinations, organizing itineraries, and planning memorable journeys together.",
    items: [
      "Discover restaurants, landmarks, hotels, cities, and nearby places.",
      "Create personalized multi-day trips and organize your travel plans.",
      "Save destinations and activities directly to your itinerary.",
      "Schedule activities with times, notes, and reservation details.",
      "View daily itinerary stops together on an interactive map.",
      "Share trips with friends, family, and fellow travelers.",
      "Invite travelers with editor or viewer permissions.",
      "Import shared itineraries into your travel collection.",
      "Explore planned and visited destinations through an interactive travel globe.",
      "Keep your trips available locally on your device.",
      "Back up and restore your trips using your account.",
    ],
  },
];

// MARK: - Features

const features = [
  <>
    <strong className="text-slate-100">
      Discover Your Next Destination:
    </strong>{" "}
    Explore cities, restaurants, hotels, landmarks, attractions,
    and nearby places to find destinations worth adding to your
    next journey.
  </>,
  <>
    <strong className="text-slate-100">
      Personalized Trip Planning:
    </strong>{" "}
    Create and organize multi-day trips with activities,
    destinations, reservations, and important travel details
    all in one place.
  </>,
  <>
    <strong className="text-slate-100">
      Day-by-Day Itineraries:
    </strong>{" "}
    Build a personalized schedule for each day of your trip,
    complete with activity times, notes, and reservation
    information.
  </>,
  <>
    <strong className="text-slate-100">
      Interactive Day Routes:
    </strong>{" "}
    View your daily itinerary stops together on a map to better
    understand where you are going and how your plans fit
    together.
  </>,
  <>
    <strong className="text-slate-100">
      Collaborative Trip Planning:
    </strong>{" "}
    Invite friends, family, and fellow travelers to participate
    in planning your next adventure through shared itineraries.
  </>,
  <>
    <strong className="text-slate-100">
      Flexible Sharing Permissions:
    </strong>{" "}
    Share your trips with editors who can contribute to the
    itinerary or viewers who simply want to follow along.
  </>,
  <>
    <strong className="text-slate-100">
      Interactive Travel Globe:
    </strong>{" "}
    Explore your planned and visited destinations across an
    interactive globe and visualize your journeys around the
    world.
  </>,
  <>
    <strong className="text-slate-100">
      On-Device Trip Access:
    </strong>{" "}
    Keep your saved trips available on your device so your
    itinerary remains close at hand throughout your journey.
  </>,
  <>
    <strong className="text-slate-100">
      Backup &amp; Restore:
    </strong>{" "}
    Sign in with your email to back up your travel plans and
    restore your trips when moving to another device.
  </>,
];

// MARK: - What's New

function WhatsNewSection() {
  return <ProjectVersionHistory versions={versionHistory} />;
}

// MARK: - Vellum Page

export default function VellumPage({
  showArrows = false,
  nextSlide,
  prevSlide,
}: SlideNavProps) {
  return (
    <ProjectPage
      layoutVariant="showcase"
      platformLabel="iOS + Android"

      // MARK: - Hero Showcase

      heroScreenshots={[HomeView, GlobeView]}
      showcasePreviewTitle="Every Journey, Beautifully Planned"
      showcasePreviewDescription="Discover new places, plan every day, and share the journey."

      // MARK: - Project Information

      showArrows={showArrows}
      nextSlide={nextSlide}
      prevSlide={prevSlide}
      appName="Vellum"
      title="Vellum"
      titleLink={
        storeLinks.appStore ||
        storeLinks.googlePlay ||
        undefined
      }
      icon={AppImages.vellum}
      iconAlt="Vellum app icon"
      subtle={
        <>
          Your personal travel atlas for discovering destinations,
          planning memorable journeys, and sharing every adventure
          with the people coming along.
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
            The world is waiting. Explore it with{" "}
            <strong className="text-(--accent)">
              Vellum
            </strong>
            .
          </p>

          <p>
            <strong className="text-(--accent)">
              Vellum
            </strong>{" "}
            is your personal and collaborative travel atlas,
            designed to bring destination discovery, itinerary
            planning, and shared travel experiences together
            in one beautifully organized space.
          </p>

          <p>
            From a spontaneous weekend getaway to a carefully
            planned international adventure, Vellum helps you
            turn travel inspiration into a journey worth
            remembering.
          </p>

          <p>
            Discover new destinations, explore restaurants,
            landmarks, hotels, and nearby attractions, then
            organize the places you want to visit into
            personalized multi-day itineraries.
          </p>

          <p>
            Plan each day with scheduled activities, reservation
            details, personal notes, and interactive maps that
            bring your destinations together. Keep everything
            organized without having to search through scattered
            messages, documents, or travel notes.
          </p>

          <p>
            Traveling together? Invite friends, family, and
            fellow travelers to your itinerary. Give them
            permission to contribute to the plan or simply
            follow along as your adventure takes shape.
          </p>

          <p>
            With an interactive travel globe,{" "}
            <strong className="text-(--accent)">
              Vellum
            </strong>{" "}
            gives you a unique perspective on the places
            you have visited and the destinations still
            waiting to be explored.
          </p>

          <p className="font-semibold text-slate-200">
            Discover more. Plan together. Explore the world.
            <br />
            One destination, one journey, and one memory at a time.
          </p>

          {/* MARK: - Version History */}

          <WhatsNewSection />

          {/* MARK: - Trip Sharing and Backup */}

          <div className="rounded-2xl border border-white/10 bg-black/20 p-4 sm:p-5">
            <h3 className="mb-3 text-lg font-bold text-white">
              Your Journeys, Always Within Reach
            </h3>

            <div className="space-y-3 text-sm leading-7 text-slate-300">
              <p>
                Your trips remain available on your device,
                keeping your saved travel plans and itineraries
                close at hand throughout your journey.
              </p>

              <p>
                Create an account using your email to back up
                your trips and restore your travel collection
                when switching to another device.
              </p>

              <p>
                When traveling with others, Vellum allows you
                to create invitations and share itineraries
                with fellow travelers.
              </p>

              <p>
                Choose whether invited travelers can edit
                the itinerary or simply view the shared
                travel plans.
              </p>
            </div>
          </div>
        </div>
      }

      // MARK: - Features

      featureTitle="Everything You Need for Your Next Adventure"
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
          src: AppImages.supabase,
          alt: "Supabase",
          href: "https://supabase.com/",
        },
      ]}
    />
  );
}