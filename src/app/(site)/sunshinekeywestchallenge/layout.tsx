import SunshineKeyWestChallengeIcon from "@/assets/CodingLogos/sunshinekeywestchallenge_favicon.png";
import { createProjectMetadata } from "@/lib/projectMetadata";

export const metadata = createProjectMetadata(
  "Sunshine Key West Challenge",
  SunshineKeyWestChallengeIcon,
);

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
