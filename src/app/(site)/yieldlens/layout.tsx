import YieldLensIcon from "@/assets/CodingLogos/yieldlens_favicon.png";
import { createProjectMetadata } from "@/lib/projectMetadata";

export const metadata = createProjectMetadata("YieldLens", YieldLensIcon);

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
