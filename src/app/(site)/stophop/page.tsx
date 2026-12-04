import Image from "next/image";
import Link from "next/link";
import AppImages from "@/constants/images";

const features = [
  "Paste an address list or house numbers on one street",
  "Packages for the same address grouped into one stop",
  "Fastest Route ordering, or keep your own order",
  "In-app Drive mode with turn-by-turn directions",
  "Delivery outcomes and notes for every package",
  "Hand-off to your favorite navigation app",
  "CSV export of finished routes",
  "No account; your routes stay on your phone",
];

export default function StopHopPage() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-5xl flex-col px-4 pb-16 pt-28 text-slate-100 sm:px-6 lg:px-8">
      <section className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div className="flex flex-col items-start gap-7">
          <Image
            src={AppImages.stopHop}
            alt="StopHop app icon"
            width={92}
            height={92}
            priority
            className="rounded-3xl border border-white/10 bg-white/5 shadow-2xl shadow-black/30"
          />
          <div className="space-y-5">
            <h1 className="max-w-2xl text-5xl font-black tracking-tight text-white sm:text-6xl">
              StopHop
            </h1>
            <p className="max-w-2xl text-xl leading-8 text-slate-300">
              A delivery route app for package drivers, postal carriers, and couriers. Turn an
              address list into ordered stops, drive to each one with in-app directions, and record
              what happened to every package.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/stophop/privacy"
              className="rounded-full bg-[color:var(--accent)] px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-black/20 transition hover:-translate-y-0.5"
            >
              Privacy Policy
            </Link>
            <Link
              href="/stophop/terms"
              className="rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-bold text-slate-100 shadow-lg shadow-black/20 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-white/25"
            >
              Terms
            </Link>
            <a
              href="mailto:rmanzano.se@gmail.com"
              className="rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-bold text-slate-100 shadow-lg shadow-black/20 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-white/25"
            >
              Contact Support
            </a>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl shadow-black/30 ring-1 ring-white/10 backdrop-blur-md">
          <div className="rounded-2xl border border-cyan-300/20 bg-[#070B10] p-6">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-cyan-200">Delivery routes, start to finish</p>
                <p className="mt-1 text-sm text-slate-400">
                  Independent app. Not affiliated with Apple, Google, or any carrier.
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-cyan-300/10 px-3 py-1 text-xs font-bold text-cyan-200">
                iOS + Android
              </span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {features.map((feature) => (
                <div
                  key={feature}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm leading-6 text-slate-200"
                >
                  {feature}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mt-10 rounded-3xl border border-white/10 bg-white/[0.04] p-6 leading-7 text-slate-300 shadow-xl shadow-black/20">
        <h2 className="mb-3 text-2xl font-bold text-white">How StopHop handles your route</h2>
        <p>
          Routes, addresses, packages, and delivery outcomes are stored only on your phone. StopHop
          has no account and no analytics. To put stops on the map and give directions, it uses
          Apple Maps on iPhone and Google Maps on Android. Fastest Route sends only the stops&apos;
          map locations, labeled with random numbers, to StopHop&apos;s routing service, which asks
          Google Route Optimization for the best order and saves nothing.
        </p>
        <p className="mt-3">
          Drive mode reads your location about once a second while its screen is open and stops
          when you leave it. StopHop never asks for background location and never records where
          you drive.
        </p>
      </section>
    </main>
  );
}
