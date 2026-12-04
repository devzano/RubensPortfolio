// app/(site)/stophop/terms/page.tsx
"use client";

import { useRouter } from "next/navigation";
import Modal from "@/components/ui/Modal";
import Terms from "@/components/Projects/StopHop/Terms";

export default function TermsStandalone() {
  const router = useRouter();
  const close = () => router.push("/stophop", { scroll: false });

  return (
    <Modal
      isOpen
      onClose={close}
      title="StopHop"
      contentClassName="glassy-effect"
    >
      <Terms />
    </Modal>
  );
}
