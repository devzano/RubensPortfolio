// app/(site)/stophop/@modal/(.)privacy/page.tsx
"use client";

import { useRouter } from "next/navigation";
import Modal from "@/components/ui/Modal";
import Privacy from "@/components/Projects/StopHop/Privacy";

export default function PrivacyModalOverlay() {
  const router = useRouter();
  const close = () => router.back();

  return (
    <Modal
      isOpen
      onClose={close}
      title="StopHop"
      contentClassName="modal-content glassy-effect"
    >
      <Privacy />
    </Modal>
  );
}
