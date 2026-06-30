import type { Metadata } from "next";
import { PrimerProvider } from "@/components/PrimerProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "LifeKit — Daily Planner & Second Brain",
  description:
    "Organize workouts, meals, todos, notes, and more in one personal dashboard.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <PrimerProvider>{children}</PrimerProvider>
      </body>
    </html>
  );
}
