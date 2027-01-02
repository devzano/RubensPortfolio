"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type TouchEvent,
  type WheelEvent,
} from "react";
import Link from "next/link";
import Image, { StaticImageData } from "next/image";
import { ExternalLink } from "lucide-react";

export type HeroItem = {
  title: string;
  href: string;
  icon?: StaticImageData | string;
};

type HeroPhoneItem = Omit<HeroItem, "href"> & {
  href?: string;
};

const AUTO_ADVANCE_MS = 2000;
const MANUAL_PAUSE_MS = 8000;
const WHEEL_IDLE_MS = 800;
const SWIPE_THRESHOLD_PX = 24;

export default function HeroVisual({
  items,
  phoneItems = items,
}: {
  items: readonly HeroItem[];
  phoneItems?: readonly HeroPhoneItem[];
}) {
  const cards = items;

  const phonePages = useMemo(
    () => [phoneItems.slice(0, 9), phoneItems.slice(9)].filter((page) => page.length > 0),
    [phoneItems]
  );

  const webItems = [
    cards.find((card) => card.title.toLowerCase() === "watchlistr"),
    cards.find((card) => card.title.toLowerCase() === "manzanos popshop"),
  ].filter(Boolean) as HeroItem[];

  const webConfig: Record<string, { url: string; href: string }> = {
    watchlistr: { url: "watchlistr.app", href: "/watchlistr-web" },
    "manzanos popshop": {
      url: "manzanospopshop.com",
      href: "/mps-web",
    },
  };

  const [activeItem, setActiveItem] = useState(webConfig.watchlistr);
  const [phonePage, setPhonePage] = useState(0);
  const [phoneCycleKey, setPhoneCycleKey] = useState(0);
  const [autoAdvanceDelay, setAutoAdvanceDelay] = useState(AUTO_ADVANCE_MS);
  const [activePhoneApp, setActivePhoneApp] = useState<string>(phoneItems[0]?.title ?? "Apps");
  const wheelLocked = useRef(false);
  const wheelReleaseTimer = useRef<number | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (phonePages.length < 2) return;

    const timeout = window.setTimeout(() => {
      setPhonePage((current) => (current + 1) % phonePages.length);
      setAutoAdvanceDelay(AUTO_ADVANCE_MS);
    }, autoAdvanceDelay);

    return () => window.clearTimeout(timeout);
  }, [autoAdvanceDelay, phoneCycleKey, phonePage, phonePages.length]);

  useEffect(
    () => () => {
      if (wheelReleaseTimer.current !== null) {
        window.clearTimeout(wheelReleaseTimer.current);
      }
    },
    []
  );

  useEffect(() => {
    setActivePhoneApp(phonePages[phonePage]?.[0]?.title ?? "Apps");
  }, [phonePage, phonePages]);

  const registerManualNavigation = useCallback(() => {
    setAutoAdvanceDelay(MANUAL_PAUSE_MS);
    setPhoneCycleKey((current) => current + 1);
  }, []);

  const stepPhonePage = useCallback(
    (direction: 1 | -1) => {
      registerManualNavigation();
      setPhonePage((current) => (current + direction + phonePages.length) % phonePages.length);
    },
    [phonePages.length, registerManualNavigation]
  );

  const handlePhoneWheel = useCallback(
    (event: WheelEvent<HTMLDivElement>) => {
      if (phonePages.length < 2) return;

      const delta =
        Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;

      if (Math.abs(delta) < 4) return;

      event.preventDefault();

      if (wheelReleaseTimer.current !== null) {
        window.clearTimeout(wheelReleaseTimer.current);
      }

      wheelReleaseTimer.current = window.setTimeout(() => {
        wheelLocked.current = false;
        wheelReleaseTimer.current = null;
      }, WHEEL_IDLE_MS);

      if (wheelLocked.current) return;

      wheelLocked.current = true;
      stepPhonePage(delta > 0 ? 1 : -1);
    },
    [phonePages.length, stepPhonePage]
  );

  const handlePhoneTouchStart = useCallback((event: TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    touchStart.current =
      event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
  }, []);

  const handlePhoneTouchEnd = useCallback(
    (event: TouchEvent<HTMLDivElement>) => {
      const start = touchStart.current;
      touchStart.current = null;
      if (!start || phonePages.length < 2) return;

      const touch = event.changedTouches[0];
      const deltaX = touch.clientX - start.x;
      const deltaY = touch.clientY - start.y;

      if (Math.abs(deltaX) < SWIPE_THRESHOLD_PX || Math.abs(deltaX) <= Math.abs(deltaY)) return;

      stepPhonePage(deltaX < 0 ? 1 : -1);
    },
    [phonePages.length, stepPhonePage]
  );

  const isPopShop = activeItem.url === "manzanospopshop.com";

  const appleItem = cards.find(
    (c) => c.title.toLowerCase() === "clipzora"
  );

  const webModal = (
    <div className="absolute left-6 right-[30%] top-6 h-[58%] rounded-xl bg-white/90 dark:bg-neutral-900/90 border border-neutral-200/80 dark:border-neutral-800/80 shadow-2xl overflow-hidden flex flex-col transition-all duration-500 hover:shadow-sky-500/10 hover:-translate-y-1 hover:scale-[1.02]">
      <div className="flex items-center gap-1.5 px-3.5 py-2.5 border-b border-neutral-200/70 dark:border-neutral-800/70 shrink-0 bg-neutral-50/50 dark:bg-neutral-950/50">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/40" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/40" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-400/40" />
        </div>

        <div className="ml-4 flex-1">
          <div className="h-7 w-full rounded-lg bg-white dark:bg-neutral-800 ring-1 ring-neutral-200 dark:ring-neutral-700 px-2.5 flex items-center justify-between group/address shadow-inner">
            <div className="flex items-center gap-2 overflow-hidden">
              <span
                className={`h-2 w-2 rounded-full shrink-0 transition-all duration-500 ${isPopShop ? "bg-white shadow-[0_0_8px_rgba(255,255,255,0.5)] ring-1 ring-black/5" : "bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]"}`}
              />
              <span className="text-[11px] sm:text-xs font-semibold tracking-tight text-neutral-500 dark:text-neutral-400 truncate">
                {activeItem.url}
              </span>
            </div>

            <Link
              href={activeItem.href}
              className="p-1 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
              title={`Open ${activeItem.url}`}
            >
              <ExternalLink
                size={12}
                className="text-neutral-400 dark:text-neutral-500 hover:text-indigo-500 transition-colors"
              />
            </Link>
          </div>
        </div>
      </div>

      <div className="flex flex-1 items-center justify-center gap-10 bg-[radial-gradient(circle_at_60%_40%,rgba(59,130,246,0.18),transparent_40%),linear-gradient(145deg,#111827_0%,#0b1020_55%,#111827_100%)] px-4">
        {webItems.map((c) => {
          const config = webConfig[c.title.toLowerCase()];
          const isActive = activeItem.url === config.url;
          const isPopShopIcon = c.title.toLowerCase() === "manzanos popshop";

          return (
            <Link
              key={c.title}
              href={config.href}
              onMouseEnter={() => setActiveItem(config)}
              className="group/icon flex flex-col items-center gap-3"
            >
              <div className="relative">
                <div className={`absolute -inset-2 rounded-xl blur-lg transition-all duration-500 ${isActive ? isPopShopIcon ? "bg-white/25 opacity-100 scale-110" : "bg-blue-500/20 opacity-100 scale-110" : "opacity-0 scale-95"}`} />

                {c.icon ? (
                  <Image
                    src={c.icon}
                    alt={c.title}
                    width={52}
                    height={52}
                    className={`relative rounded-xl ring-1 transition-all duration-300 transform ${
                      isActive
                        ? isPopShopIcon
                          ? "scale-110 ring-white/40 shadow-[0_0_18px_rgba(255,255,255,0.28)]"
                          : "scale-110 ring-blue-400/40 shadow-[0_0_18px_rgba(59,130,246,0.28)]"
                        : "ring-black/5 dark:ring-white/5 grayscale-[0.3] group-hover/icon:grayscale-0"
                    } group-hover/icon:scale-110 group-hover/icon:shadow-xl`}
                    style={isActive ? { borderColor: "var(--accent)" } : undefined}
                  />
                ) : (
                  <div className="flex h-[52px] w-[52px] items-center justify-center rounded-xl bg-neutral-800">
                    <span className="text-[10px] text-neutral-500 uppercase font-bold">{c.title[0]}</span>
                  </div>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );

  const macLaptopModal = (
    <Link
      href="/clipzora"
      aria-label="Open Clipzora"
      className="absolute left-5 bottom-5 z-20 w-[42%] max-w-[300px] transition-all duration-500 hover:-translate-y-1 hover:scale-[1.02] group/mac"
    >
      <div className="relative mx-auto w-full">
        <div className="absolute -inset-6 rounded-[2.5rem] bg-indigo-500/20 blur-3xl opacity-70 transition-all duration-500 group-hover/mac:opacity-100 group-hover/mac:scale-105" />

        <div className="relative mx-auto w-[86%] overflow-hidden rounded-t-[18px] border border-neutral-300/80 dark:border-neutral-700/80 bg-neutral-950 shadow-[0_20px_55px_rgba(0,0,0,0.35),0_0_35px_rgba(99,102,241,0.12)] ring-1 ring-white/10 transition-shadow duration-500 group-hover/mac:shadow-[0_20px_60px_rgba(0,0,0,0.38),0_0_45px_rgba(99,102,241,0.18)]">
          <div className="absolute left-1/2 top-1.5 z-10 h-1.5 w-10 -translate-x-1/2 rounded-b-full bg-black/55" />

          <div className="relative aspect-[16/10] overflow-hidden bg-neutral-950">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_55%_38%,rgba(99,102,241,0.34),transparent_32%),linear-gradient(135deg,rgba(38,38,38,0.98),rgba(9,9,11,0.98))]" />
            <div className="absolute -left-10 bottom-0 h-28 w-44 rounded-full bg-indigo-400/20 blur-2xl" />
            <div className="absolute right-4 top-4 h-12 w-12 rounded-full bg-blue-400/10 blur-xl" />

            <div className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center">
              {appleItem?.icon ? (
                <Image
                  src={appleItem.icon}
                  alt="Clipzora"
                  width={42}
                  height={42}
                  className="rounded-xl shadow-lg"
                />
              ) : (
                <span className="text-sm font-black text-white/80">C</span>
              )}
            </div>
          </div>
        </div>

        <div className="relative mx-auto h-4 w-full rounded-b-[18px] bg-linear-to-b from-neutral-200 to-neutral-400 dark:from-neutral-700 dark:to-neutral-900 shadow-[0_14px_28px_rgba(0,0,0,0.28),0_0_20px_rgba(99,102,241,0.10)] ring-1 ring-black/10 dark:ring-white/10 transition-shadow duration-500 group-hover/mac:shadow-[0_14px_30px_rgba(0,0,0,0.3),0_0_28px_rgba(99,102,241,0.16)]">
          <div className="absolute left-1/2 top-0 h-1.5 w-16 -translate-x-1/2 rounded-b-lg bg-neutral-400/60 dark:bg-neutral-950/70" />
        </div>
      </div>
    </Link>
  );

  // Below a 31rem-wide stage the phone is too narrow for fixed sizes, so its contents
  // scale with its own width (cqw). This keys off the stage, not the viewport, because
  // the two-column layout also makes the stage small on ~1024px screens.
  const iPhoneModal = (
    <div
      className="@container/phone absolute right-3 bottom-3 z-30 h-[84%] w-[35%] @[31rem]/stage:right-6 @[31rem]/stage:bottom-5 @[31rem]/stage:h-[75%] @[31rem]/stage:w-[31%] touch-pan-y overscroll-contain transition-all duration-500 ease-out hover:-translate-y-1 hover:scale-[1.02] group/phone"
      onWheel={handlePhoneWheel}
      onTouchStart={handlePhoneTouchStart}
      onTouchEnd={handlePhoneTouchEnd}
      onTouchCancel={() => {
        touchStart.current = null;
      }}
      onMouseLeave={() => {
        setActivePhoneApp(phonePages[phonePage]?.[0]?.title ?? "Apps");
      }}
    >
      <div className="absolute -inset-5 rounded-[2.25rem] bg-blue-500/15 blur-3xl opacity-70 transition-all duration-500 group-hover/phone:opacity-100 group-hover/phone:scale-105" />

      <div className="relative h-full w-full rounded-[min(2rem,20cqw)] @[31rem]/stage:rounded-[2rem] border border-neutral-700/90 bg-neutral-950 p-[3px] shadow-[0_20px_50px_rgba(0,0,0,0.28),0_0_30px_rgba(59,130,246,0.10)] ring-1 ring-white/10 transition-shadow duration-500 group-hover/phone:shadow-[0_22px_55px_rgba(0,0,0,0.32),0_0_40px_rgba(59,130,246,0.16)]">
        <span className="pointer-events-none absolute -left-[3px] top-[24%] h-[17cqw] @[31rem]/stage:h-7 w-[2px] rounded-l-full bg-neutral-700" />
        <span className="pointer-events-none absolute -left-[3px] top-[37%] h-[24cqw] @[31rem]/stage:h-10 w-[2px] rounded-l-full bg-neutral-700" />
        <span className="pointer-events-none absolute -right-[3px] top-[31%] h-[29cqw] @[31rem]/stage:h-12 w-[2px] rounded-r-full bg-neutral-700" />

        <div className="relative h-full w-full overflow-hidden rounded-[calc(min(2rem,20cqw)-4px)] @[31rem]/stage:rounded-[1.75rem] bg-[radial-gradient(circle_at_60%_40%,rgba(59,130,246,0.18),transparent_40%),linear-gradient(145deg,#111827_0%,#0b1020_55%,#111827_100%)] p-[min(0.75rem,7cqw)] @[31rem]/stage:p-3 backdrop-blur-2xl">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_12%,rgba(59,130,246,0.12),transparent_34%)]" />

          <div className="relative flex h-[min(1.75rem,17cqw)] @[31rem]/stage:h-7 w-full items-start justify-center @[31rem]/stage:pt-1">
            <div className="relative flex h-[min(1.25rem,15cqw)] min-w-[45cqw] max-w-full @[31rem]/stage:h-5 @[31rem]/stage:min-w-16 @[31rem]/stage:max-w-28 items-center justify-center rounded-full bg-neutral-950 px-[min(0.75rem,6cqw)] @[31rem]/stage:px-3 shadow-[0_2px_8px_rgba(0,0,0,0.35)] ring-1 ring-white/5 transition-all duration-300 group-hover/phone:min-w-20">
              <span className="relative max-w-full truncate text-[clamp(8px,8.5cqw,10px)] @[31rem]/stage:max-w-[76px] @[31rem]/stage:text-[10px] font-semibold tracking-tight text-white/80 transition-all duration-300">
                {activePhoneApp}
              </span>
            </div>
          </div>

          <div className="relative h-[calc(100%-33cqw)] @[31rem]/stage:mt-2 @[31rem]/stage:h-[calc(100%-5.25rem)] overflow-hidden">
            <div
              className="flex h-full transition-transform duration-500 ease-out motion-reduce:transition-none"
              style={{ transform: `translateX(-${phonePage * 100}%)` }}
            >
              {phonePages.map((page, pageIndex) => (
                <div
                  key={pageIndex}
                  className="grid min-w-full self-start grid-cols-3 @[31rem]/stage:px-2"
                  style={{
                    gridTemplateRows: `repeat(${Math.ceil(page.length / 3)}, minmax(0, 1fr))`,
                    height: `${(Math.ceil(page.length / 3) / 3) * 100}%`,
                  }}
                  aria-hidden={phonePage !== pageIndex}
                >
                  {page.map((c) => {
                    const icon = c.icon ? (
                      <span className="relative grid place-items-center">
                        <span className="absolute -inset-1 rounded-xl bg-blue-500/0 blur-md transition-opacity duration-300 group-hover/phone-icon:bg-blue-500/15" />
                        <Image
                          src={c.icon}
                          alt=""
                          width={30}
                          height={30}
                          className="relative size-[min(30px,20cqw)] max-w-none rounded-[26%] @[31rem]/stage:size-[30px] @[31rem]/stage:rounded-lg shadow-sm transition-shadow duration-300 group-hover/phone-icon:shadow-[0_0_14px_rgba(59,130,246,0.18)]"
                        />
                      </span>
                    ) : (
                      <span className="size-[min(30px,20cqw)] @[31rem]/stage:size-[30px]" />
                    );

                    const className =
                      "h-full @[31rem]/stage:h-auto @[31rem]/stage:aspect-square flex items-center justify-center transition-all duration-300 hover:scale-110 hover:drop-shadow-lg active:scale-95 group/phone-icon";

                    return c.href ? (
                      <Link
                        key={c.title}
                        href={c.href}
                        aria-label={c.title}
                        onMouseEnter={() => setActivePhoneApp(c.title)}
                        onFocus={() => setActivePhoneApp(c.title)}
                        className={className}
                        tabIndex={phonePage === pageIndex ? 0 : -1}
                      >
                        {icon}
                      </Link>
                    ) : (
                      <span
                        key={c.title}
                        onMouseEnter={() => setActivePhoneApp(c.title)}
                        className={className}
                        aria-label={c.title}
                      >
                        {icon}
                      </span>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {phonePages.length > 1 ? (
            <div className="absolute inset-x-0 bottom-[14cqw] @[31rem]/stage:bottom-6 z-10 flex items-center justify-center gap-1.5">
              {phonePages.map((_, pageIndex) => (
                <button
                  key={pageIndex}
                  type="button"
                  aria-label={`Show app page ${pageIndex + 1}`}
                  aria-current={phonePage === pageIndex ? "page" : undefined}
                  onClick={() => {
                    setPhonePage(pageIndex);
                    registerManualNavigation();
                  }}
                  className={`relative h-1.5 rounded-full transition-all duration-300 before:absolute before:-inset-x-[3px] before:-inset-y-2 ${
                    phonePage === pageIndex
                      ? "w-4 bg-blue-500 dark:bg-blue-400"
                      : "w-1.5 bg-neutral-300 hover:bg-neutral-400 dark:bg-neutral-700 dark:hover:bg-neutral-600"
                  }`}
                />
              ))}
            </div>
          ) : null}

          <div className="absolute bottom-[6cqw] left-1/2 h-[3px] w-[38cqw] @[31rem]/stage:bottom-2.5 @[31rem]/stage:h-1 @[31rem]/stage:w-14 -translate-x-1/2 rounded-full bg-neutral-900/70 dark:bg-white/70" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="relative aspect-4/3 w-full group/hero">
      <div className="absolute inset-0 p-4 sm:p-6">
        <div className="@container/stage relative h-full w-full rounded-2xl overflow-hidden bg-white/40 dark:bg-neutral-900/40 backdrop-blur-xl ring-1 ring-neutral-200/50 dark:ring-neutral-800/50 shadow-2xl">

          {webModal}
          {macLaptopModal}
          {iPhoneModal}

        </div>
      </div>
    </div>
  );
}
