import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AssistantProvider } from "@/store/assistant-store";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AssistantDrawer } from "@/components/assistant/AssistantDrawer";
import { SkipToContentLink } from "@/components/ui/SkipToContentLink";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "CORVANT — THE HUMAN ATLAS",
    template: "%s | CORVANT",
  },
  description:
    "Every Layer. Every Structure. Every Detail. Interactive 3D human anatomy exploration platform from full-body layers to microscopic cellular structures.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`}>
      <body className="flex min-h-screen flex-col bg-corvant-bg font-sans text-corvant-text antialiased">
        <AssistantProvider>
          <SkipToContentLink />
          <Navbar />
          <div id="main-content" className="flex-1">{children}</div>
          <Footer />
          <AssistantDrawer />
        </AssistantProvider>
      </body>
    </html>
  );
}
