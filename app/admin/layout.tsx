import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Owner Dashboard", template: "%s | Owner Dashboard" },
  robots: { index: false, follow: false },
};

export default function AdminRoot({ children }: { children: React.ReactNode }) {
  return <div className="flex min-h-screen flex-col bg-sand">{children}</div>;
}
