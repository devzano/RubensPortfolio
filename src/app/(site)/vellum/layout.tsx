import VellumIcon from "@/assets/CodingLogos/vellum_icon.png";
import { createProjectMetadata } from "@/lib/projectMetadata";

export const metadata = createProjectMetadata("Vellum", VellumIcon);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
