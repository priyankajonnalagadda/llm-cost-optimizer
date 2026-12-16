
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lumen | AI Cost Intelligence",
  description:
    "Analyze your LLM workload, discover cheaper models, and optimize AI infrastructure spending.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
