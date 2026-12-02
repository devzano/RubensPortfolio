import LogiqoIcon from "@/assets/CodingLogos/logiqo_icon.png";
import { createProjectMetadata } from "@/lib/projectMetadata";

export const metadata = createProjectMetadata("Logiqo", LogiqoIcon);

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
