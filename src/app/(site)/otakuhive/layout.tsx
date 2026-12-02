import OtakuHiveIcon from "@/assets/CodingLogos/otakuhive_favicon.png";
import { createProjectMetadata } from "@/lib/projectMetadata";

export const metadata = createProjectMetadata("OtakuHive", OtakuHiveIcon);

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
