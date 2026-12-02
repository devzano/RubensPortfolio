// src/app/not-found.tsx
import ErrorShell from "@/components/Home/ErrorShell";

export default function NotFound() {
  return (
    <ErrorShell
      title="404 – Page Not Found"
      message="the page you’re looking for doesn’t exist or was moved"
      showHome
    />
  );
}