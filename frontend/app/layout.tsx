import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EventOp — Best Decorators & Caterers in Kolkata",
  description:
    "Find top-rated decorators, caterers, and event planners in Kolkata. Get instant quotes for weddings, birthdays, pujas, and more.",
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
