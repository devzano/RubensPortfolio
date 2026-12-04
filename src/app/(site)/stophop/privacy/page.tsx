// app/(site)/stophop/privacy/page.tsx
"use client";

import { useRouter } from "next/navigation";
import Modal from "@/components/ui/Modal";
import Privacy from "@/components/Projects/StopHop/Privacy";

export default function PrivacyStandalone() {
  const router = useRouter();
  const close = () => router.push("/stophop", { scroll: false });

  return (
    <Modal
      isOpen
      onClose={close}
      title="StopHop"
      contentClassName="glassy-effect"
    >
      <Privacy />
    </Modal>
  );
}
