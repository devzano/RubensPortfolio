"use client";

import { useRouter } from "next/navigation";
import Modal from "@/components/ui/Modal";
import Terms from "@/components/Projects/Vellum/Terms";

export default function TermsStandalone() {
  const router = useRouter();
  const close = () => router.push("/vellum", { scroll: false });

  return (
    <Modal
      isOpen
      onClose={close}
      title="Vellum"
      contentClassName="glassy-effect"
    >
      <Terms />
    </Modal>
  );
}
