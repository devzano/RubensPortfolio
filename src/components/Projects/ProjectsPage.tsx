"use client";

import React, { useMemo, useState } from "react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import {
  Apple,
  ChevronLeft,
  ChevronRight,
  Download,
  MessageSquare,
  Play,
  Rocket,
  ExternalLink,
} from "lucide-react";
import ProjectHeader, {
  type ProjectHeaderProps,
} from "@/components/Projects/ProjectHeader";
import ScreenshotGridRotator, {
  type ScreenshotGridRotatorProps,
} from "@/components/Projects/ScreenshotGridRotator";
import FeedbackModal from "@/components/MailForm/FeedbackModal";
import useIconAccent from "@/hooks/useIconAccent";
import type { Feedback } from "@/types/types";

export type BuiltWithLogo = {
  src: StaticImageData | string;
  alt: string;
  href?: string;
  onClick?: () => void;
};

export type ProjectPageProps = {
  title: string;
  titleLink?: string;
  showArrows?: boolean;
  nextSlide?: ProjectHeaderProps["nextSlide"];
  prevSlide?: ProjectHeaderProps["prevSlide"];
  subtle?: React.ReactNode;
  icon?: StaticImageData | string;
  iconAlt?: string;
  autoThemeFromIcon?: boolean;
  themeFallback?: string;
  appName: string;
  actions?:
    | ProjectHeaderProps["actions"]
    | ((helpers: {
        openFeedback: () => void;
      }) => ProjectHeaderProps["actions"]);
  screenshots: (StaticImageData | string)[];
  screenshotProps?: Partial<ScreenshotGridRotatorProps>;
  description?: React.ReactNode;
  whatsNew?: React.ReactNode;
  featureTitle?: string;
  features?: React.ReactNode[];
  builtWith?: BuiltWithLogo[];
  layoutVariant?: "standard" | "showcase";
  heroActionCount?: number;
  heroScreenshots?: (StaticImageData | string)[];
  platformLabel?: string;
  showcasePreviewTitle?: string;
  showcasePreviewDescription?: string;
  secondaryActionTitle?: string;
  secondaryActionDescription?: React.ReactNode;
  galleryDescription?: string;
  featuresDescription?: string;
  projectDetailsDescription?: string;
  className?: string;
};

type ProjectAction = NonNullable<
  ProjectHeaderProps["actions"]
>[number];

// MARK: - Showcase Action

function ShowcaseAction({ action }: { action: ProjectAction }) {
  const icon =
    action.label.includes("App Store") ||
    action.label === "Apple Store" ||
    action.label === "iOS" ||
    action.label === "macOS" ? (
      <Apple aria-hidden="true" size={17} />
    ) : action.label === "Play Store" ? (
      <Play aria-hidden="true" size={17} />
    ) : action.label === "TestFlight" ? (
      <Rocket aria-hidden="true" size={17} />
    ) : action.label.includes("IPA") ||
      action.label.includes("APK") ? (
      <Download aria-hidden="true" size={17} />
    ) : action.label.includes("Feedback") ? (
      <MessageSquare aria-hidden="true" size={17} />
    ) : action.label.includes("Store") ||
      action.label.includes("Landing Page") ? (
      <ExternalLink aria-hidden="true" size={17} />
    ) : null;

  const isPrimary =
    action.variant === "primary" ||
    action.variant === "accent";

  const className = `inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold shadow-lg shadow-black/20 transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-(--accent) ${
    isPrimary
      ? "bg-(--accent) text-slate-950"
      : "border border-white/15 bg-white/5 text-slate-100 backdrop-blur-md hover:border-white/25"
  }`;

  if (action.href) {
    const isExternal =
      action.external ?? /^https?:\/\//i.test(action.href);

    return isExternal ? (
      <a
        href={action.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {icon}
        {action.label}
      </a>
    ) : (
      <Link href={action.href} className={className}>
        {icon}
        {action.label}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={action.onClick}
      className={className}
    >
      {icon}
      {action.label}
    </button>
  );
}

// MARK: - Project Page

export default function ProjectPage({
  title,
  titleLink,
  showArrows = false,
  nextSlide,
  prevSlide,
  subtle,
  icon,
  iconAlt,
  autoThemeFromIcon = true,
  themeFallback = "#6366F1",
  appName,
  actions,
  screenshots,
  screenshotProps,
  description,
  whatsNew,
  featureTitle = "Features",
  features,
  builtWith = [],
  layoutVariant = "standard",
  heroActionCount = 3,
  heroScreenshots,
  platformLabel,
  showcasePreviewTitle,
  showcasePreviewDescription,
  secondaryActionTitle = "More ways to explore",
  secondaryActionDescription,
  galleryDescription,
  featuresDescription,
  projectDetailsDescription,
  className = "",
}: ProjectPageProps) {
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] =
    useState(false);

  const [isSubmittingFeedback, setIsSubmittingFeedback] =
    useState(false);

  const [feedbackStatus, setFeedbackStatus] = useState<{
    tone: "success" | "error" | null;
    message: string | null;
  }>({
    tone: null,
    message: null,
  });

  const [feedback, setFeedback] = useState<Feedback>({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });

  // MARK: - Feedback

  const openFeedback = () => {
    setFeedbackStatus({
      tone: null,
      message: null,
    });

    setIsFeedbackModalOpen(true);
  };

  const handleFeedbackSubmit = async (
    e: React.FormEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();

    setIsSubmittingFeedback(true);

    setFeedbackStatus({
      tone: null,
      message: null,
    });

    try {
      const res = await fetch("/api/sendMail", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          appName,
          ...feedback,
        }),
      });

      const data = (await res.json().catch(() => null)) as {
        error?: string;
      } | null;

      if (res.ok) {
        setFeedbackStatus({
          tone: "success",
          message: "Feedback sent successfully.",
        });

        setFeedback({
          firstName: "",
          lastName: "",
          email: "",
          message: "",
        });
      } else {
        setFeedbackStatus({
          tone: "error",
          message:
            data?.error ??
            "Failed to send feedback. Please try again later.",
        });
      }
    } catch {
      setFeedbackStatus({
        tone: "error",
        message: "Error sending feedback. Please try again later.",
      });
    } finally {
      setIsSubmittingFeedback(false);
    }
  };

  const headerActions = useMemo(() => {
    if (typeof actions === "function") {
      return actions({ openFeedback }) ?? [];
    }

    return actions ?? [];
  }, [actions]);

  const { cssVars } = useIconAccent(
    autoThemeFromIcon ? icon : undefined,
    {
      fallback: themeFallback,
    },
  );

  // MARK: - Showcase Layout

  if (layoutVariant === "showcase") {
    const isWebPreview = screenshotProps?.variant === "web";
    const primaryActions = headerActions.slice(
      0,
      heroActionCount,
    );

    const secondaryActions =
      headerActions.slice(heroActionCount);

    const previewScreenshots = heroScreenshots?.length
      ? heroScreenshots
      : screenshots.slice(0, isWebPreview ? 1 : 2);
    const previewColumnCount = isWebPreview
      ? 1
      : Math.min(2, Math.max(1, previewScreenshots.length));
    const resolvedPlatformLabel =
      platformLabel ?? (isWebPreview ? "Web" : "Mobile");

    return (
      <div
        className={`mx-auto flex min-h-dvh w-full max-w-5xl flex-col px-4 pb-16 pt-28 text-slate-100 sm:px-6 lg:px-8 ${className}`}
        style={autoThemeFromIcon ? cssVars : undefined}
      >
        {/* Project Navigation */}

        {showArrows && (
          <nav
            className="mb-8 flex items-center justify-between"
            aria-label="Project navigation"
          >
            <button
              type="button"
              onClick={prevSlide}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-100 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-white/25"
              aria-label="Previous project"
            >
              <ChevronLeft aria-hidden="true" size={20} />
            </button>

            <button
              type="button"
              onClick={nextSlide}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-100 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-white/25"
              aria-label="Next project"
            >
              <ChevronRight aria-hidden="true" size={20} />
            </button>
          </nav>
        )}

        {/* Hero Section */}

        <section className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="flex flex-col items-start gap-7">
            {icon && (
              <Image
                src={icon}
                alt={iconAlt ?? `${title} app icon`}
                width={92}
                height={92}
                priority
                className="rounded-3xl border border-white/10 bg-white/5 shadow-2xl shadow-black/30"
              />
            )}

            <div className="space-y-5">
              <h1 className="max-w-2xl text-5xl font-black tracking-tight text-white sm:text-6xl">
                {title}
              </h1>

              {subtle && (
                <div className="max-w-2xl text-xl leading-8 text-slate-300">
                  {subtle}
                </div>
              )}
            </div>

            {primaryActions.length > 0 && (
              <div className="flex flex-wrap gap-3">
                {primaryActions.map((action) => (
                  <ShowcaseAction
                    key={action.label}
                    action={action}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl shadow-black/30 ring-1 ring-white/10 backdrop-blur-md">
            <div className="rounded-2xl border border-(--accent-soft) bg-[#080E18] p-5">
              <div className="mb-5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-(--accent-light)">
                    {showcasePreviewTitle ?? `${title} at a glance`}
                  </p>

                  <p className="mt-1 text-sm text-slate-400">
                    {showcasePreviewDescription ??
                      (isWebPreview
                        ? "A closer look at the web experience."
                        : "A closer look at the mobile experience.")}
                  </p>
                </div>

                <span className="rounded-full bg-(--accent-soft) px-3 py-1 text-xs font-bold text-(--accent-light)">
                  {resolvedPlatformLabel}
                </span>
              </div>

              <ScreenshotGridRotator
                images={previewScreenshots}
                intervalMs={6000}
                variant={isWebPreview ? "web" : "app"}
                cols={{
                  mobile: previewColumnCount,
                  desktop: previewColumnCount,
                }}
                aspect={screenshotProps?.aspect ?? "9/19"}
                webAspect={screenshotProps?.webAspect ?? "16/9"}
                fit={screenshotProps?.fit}
                objectPosition={screenshotProps?.objectPosition}
                sizes="(max-width: 1024px) 42vw, 220px"
                webSizes="(max-width: 1024px) 90vw, 520px"
                deferUntilMounted
                className={
                  !isWebPreview && previewColumnCount === 1
                    ? "max-w-[240px]"
                    : ""
                }
              />
            </div>
          </div>
        </section>

        {/* Additional Installation Options */}

        {secondaryActions.length > 0 && (
          <section className="mt-10 rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-xl shadow-black/20">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-xl">
                <h2 className="text-2xl font-bold text-white">
                  {secondaryActionTitle}
                </h2>

                <p className="mt-2 leading-7 text-slate-300">
                  {secondaryActionDescription ?? (
                    <>Choose another way to access <b>{title}</b>.</>
                  )}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                {secondaryActions.map((action) => (
                  <ShowcaseAction
                    key={action.label}
                    action={action}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* About Project */}

        {description && (
          <section className="mt-10 rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-xl shadow-black/20 backdrop-blur-md sm:p-6">
            <h2 className="mb-3 text-xl font-bold text-white">
              About {title}
            </h2>

            <div className="leading-7 text-slate-300">
              {description}
            </div>
          </section>
        )}

        {/* Screenshots */}

        <section className="mt-10">
          <div className="mb-5">
            <h2 className="text-3xl font-bold text-white">
              Inside {title}
            </h2>

            <p className="mt-2 text-slate-300">
              {galleryDescription ?? `Explore the ${resolvedPlatformLabel.toLowerCase()} experience.`}
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-4 shadow-2xl shadow-black/30 ring-1 ring-white/10 backdrop-blur-md">
            <div className="rounded-2xl border border-white/10 bg-black/30 p-4 shadow-inner">
              <ScreenshotGridRotator
                images={screenshots}
                intervalMs={4000}
                cols={{
                  mobile: 2,
                  desktop: 4,
                }}
                aspect="9/19"
                sizes="(max-width: 768px) 45vw, (max-width: 1024px) 25vw, 240px"
                deferUntilMounted
                {...screenshotProps}
              />
            </div>
          </div>
        </section>

        {/* Features */}

        {features && features.length > 0 && (
          <section className="mt-10 rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-xl shadow-black/20">
            <div className="mb-6 max-w-2xl">
              <h2 className="text-3xl font-bold text-white">
                {featureTitle}
              </h2>

              <p className="mt-2 leading-7 text-slate-300">
                {featuresDescription ?? `Core capabilities and workflows in ${title}.`}
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-white/10 bg-black/20 p-4 text-sm leading-6 text-slate-300"
                >
                  {feature}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Stacked Project Information */}

        {(builtWith.length > 0 || whatsNew) && (
          <div className="mt-10 flex flex-col gap-6">
            {/* Project Details Strip */}

            {builtWith.length > 0 && (
              <section className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-xl shadow-black/20 backdrop-blur-md sm:p-6">
                <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                  <div className="min-w-0 lg:max-w-xs">
                    <h2 className="text-xl font-bold text-white">
                      Project Details
                    </h2>

                    <p className="mt-1 text-sm leading-6 text-slate-400">
                      {projectDetailsDescription ?? `Tools and technologies used to build ${title}.`}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 lg:justify-end">
                    {builtWith.map((logo, index) => {
                      const key = `${logo.alt}-${index}`;

                      const logoClassName =
                        "group inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-black/20 transition-all duration-200 hover:-translate-y-1 hover:border-white/20 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent)";

                      const logoImage = (
                        <Image
                          src={logo.src}
                          alt={logo.alt}
                          width={36}
                          height={36}
                          draggable={false}
                          className="h-9 w-9 select-none rounded-md object-contain opacity-80 grayscale transition-all duration-200 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0"
                        />
                      );

                      if (logo.href) {
                        const isExternal =
                          /^https?:\/\//i.test(logo.href);

                        return (
                          <Link
                            key={key}
                            href={logo.href}
                            target={
                              isExternal ? "_blank" : undefined
                            }
                            rel={
                              isExternal
                                ? "noopener noreferrer"
                                : undefined
                            }
                            className={logoClassName}
                            aria-label={logo.alt}
                            title={logo.alt}
                          >
                            {logoImage}
                          </Link>
                        );
                      }

                      if (logo.onClick) {
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={logo.onClick}
                            className={`${logoClassName} cursor-pointer`}
                            aria-label={logo.alt}
                            title={logo.alt}
                          >
                            {logoImage}
                          </button>
                        );
                      }

                      return (
                        <span
                          key={key}
                          className={logoClassName}
                          title={logo.alt}
                        >
                          {logoImage}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </section>
            )}

            {/* What's New */}

            {whatsNew && (
              <div className="w-full">
                {whatsNew}
              </div>
            )}
          </div>
        )}

        {/* Feedback Modal */}

        <FeedbackModal
          isOpen={isFeedbackModalOpen}
          onClose={() => setIsFeedbackModalOpen(false)}
          onSubmit={handleFeedbackSubmit}
          feedback={feedback}
          setFeedback={setFeedback}
          appName={appName}
          isSubmitting={isSubmittingFeedback}
          statusMessage={feedbackStatus.message}
          statusTone={feedbackStatus.tone}
        />
      </div>
    );
  }

  // MARK: - Standard Layout

  return (
    <div
      className={`relative mx-auto max-w-6xl px-4 py-12 sm:py-16 ${className}`}
      style={autoThemeFromIcon ? cssVars : undefined}
    >
      <ProjectHeader
        title={title}
        titleLink={titleLink}
        showArrows={showArrows}
        nextSlide={nextSlide}
        prevSlide={prevSlide}
        actions={headerActions}
        subtle={subtle}
        icon={icon}
        iconAlt={iconAlt}
      />

      <div className="mx-auto w-full">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-2xl shadow-black/40 backdrop-blur-md ring-1 ring-white/10">
          {/* Screenshots */}

          <div className="rounded-xl border border-white/10 bg-black/30 p-4 shadow-inner">
            <ScreenshotGridRotator
              images={screenshots}
              intervalMs={4000}
              cols={{
                mobile: 2,
                desktop: 4,
              }}
              aspect="9/19"
              sizes="(max-width: 768px) 45vw, (max-width: 1024px) 25vw, 240px"
              deferUntilMounted
              {...screenshotProps}
            />
          </div>

          {/* Description and Features */}

          {(description ||
            (features && features.length > 0)) && (
            <div className="mx-auto mt-6 max-w-5xl rounded-xl border border-white/10 bg-white/5 p-6 text-slate-200 shadow-lg shadow-black/20">
              {description && (
                <div className="leading-relaxed">
                  {description}
                </div>
              )}

              {features && features.length > 0 && (
                <div className="mt-5">
                  <h3 className="mb-2 text-lg font-semibold text-slate-100">
                    {featureTitle}
                  </h3>

                  <ul className="list-disc space-y-2 pl-6 text-slate-300 marker:text-(--accent-deep)">
                    {features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Built With */}

          {builtWith.length > 0 && (
            <div className="mx-auto mt-6 flex max-w-2xl flex-wrap items-center justify-center gap-4">
              {builtWith.map((logo, index) => {
                const img = (
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={44}
                    height={44}
                    className="h-11 w-11 select-none rounded-md object-contain opacity-90 grayscale transition hover:scale-105 hover:opacity-100 hover:grayscale-0"
                    draggable={false}
                  />
                );

                return (
                  <span
                    key={`${logo.alt}-${index}`}
                    className="inline-block"
                  >
                    {logo.href ? (
                      <Link
                        href={logo.href}
                        target={
                          /^https?:\/\//i.test(logo.href)
                            ? "_blank"
                            : undefined
                        }
                      >
                        {img}
                      </Link>
                    ) : logo.onClick ? (
                      <button
                        type="button"
                        onClick={logo.onClick}
                        className="cursor-pointer"
                        aria-label={logo.alt}
                        title={logo.alt}
                      >
                        {img}
                      </button>
                    ) : (
                      img
                    )}
                  </span>
                );
              })}
            </div>
          )}

          {/* What's New */}

          {whatsNew && (
            <div className="mx-auto mt-6 max-w-5xl">
              {whatsNew}
            </div>
          )}
        </div>
      </div>

      {/* Feedback Modal */}

      <FeedbackModal
        isOpen={isFeedbackModalOpen}
        onClose={() => setIsFeedbackModalOpen(false)}
        onSubmit={handleFeedbackSubmit}
        feedback={feedback}
        setFeedback={setFeedback}
        appName={appName}
        isSubmitting={isSubmittingFeedback}
        statusMessage={feedbackStatus.message}
        statusTone={feedbackStatus.tone}
      />
    </div>
  );
}
