import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TextToSchedule - Convert Text to Calendar Events",
  description: "Paste any text with event information and instantly create calendar events. Powered by AI.",
  keywords: ["calendar", "events", "AI", "scheduling", "text to calendar"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-black text-white antialiased">
        {children}
      </body>
    </html>
  );
}
