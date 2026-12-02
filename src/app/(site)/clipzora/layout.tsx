import ClipzoraIcon from "@/assets/CodingLogos/clipzora_favicon.png";
import { createProjectMetadata } from "@/lib/projectMetadata";

export const metadata = createProjectMetadata("Clipzora", ClipzoraIcon);

export default function Layout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <>
      {children}
      {modal}
    </>
  );
}
