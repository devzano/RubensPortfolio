"use client";

import { useState } from "react";
import ProjectVersionSelect from "@/components/Projects/ProjectVersionSelect";

export type ProjectVersion = {
  version: string;
  title: string;
  description?: string;
  items: readonly string[];
};

type ProjectVersionHistoryProps = {
  versions: readonly ProjectVersion[];
};

export default function ProjectVersionHistory({
  versions,
}: ProjectVersionHistoryProps) {
  const [selectedVersion, setSelectedVersion] = useState(
    versions[0].version,
  );
  const selected =
    versions.find((item) => item.version === selectedVersion) ?? versions[0];

  return (
    <section className="mt-8 rounded-3xl border border-white/10 bg-white/4 p-5 sm:p-6">
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="mb-1 text-xs font-bold uppercase tracking-[0.2em] text-(--accent)">
            Version History
          </p>

          <h3 className="text-xl font-bold text-white">What’s New</h3>
        </div>

        <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Select Version
          <ProjectVersionSelect
            value={selectedVersion}
            onChange={(event) => setSelectedVersion(event.target.value)}
            className="min-w-40 normal-case tracking-normal"
          >
            {versions.map((item) => (
              <option key={item.version} value={item.version}>
                Version {item.version}
              </option>
            ))}
          </ProjectVersionSelect>
        </label>
      </div>

      <div className="rounded-2xl border border-white/10 bg-black/20 p-4 sm:p-5">
        <div className={selected.description ? "mb-4" : "mb-3"}>
          <div className="mb-2 inline-flex rounded-full border border-(--accent)/20 bg-(--accent)/10 px-3 py-1 text-xs font-bold text-(--accent)">
            Version {selected.version}
          </div>

          <h4 className="text-lg font-bold text-white">{selected.title}</h4>

          {selected.description && (
            <p className="mt-1 text-sm leading-relaxed text-slate-400">
              {selected.description}
            </p>
          )}
        </div>

        <ul className="space-y-3 text-sm leading-relaxed text-slate-300">
          {selected.items.map((item) => (
            <li key={item} className="flex gap-3">
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-(--accent)"
              />

              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
