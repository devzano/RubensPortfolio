import type { Metadata } from "next";
import type { StaticImageData } from "next/image";

export function createProjectMetadata(title: string, icon: StaticImageData): Metadata {
  return {
    title,
    icons: {
      icon: [{ url: icon.src, type: "image/png" }],
      shortcut: icon.src,
      apple: icon.src,
    },
  };
}
