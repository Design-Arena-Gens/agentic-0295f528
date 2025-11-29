import type { Metadata } from "next";
import "./globals.css";

const title = "Food Vlog Prompt Builder";
const description = "Ready-to-use cinematic prompt for Google Veo 3.1 frame-to-video focused on food vlogging.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url: "https://agentic-0295f528.vercel.app",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title,
    description
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
        {children}
      </body>
    </html>
  );
}
