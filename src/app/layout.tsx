import type { Metadata } from "next";
import "./globals.css";
import { SITE_CONFIG } from "@/config/players";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "intTracker — Track Your Feeding Friends",
  description: `League of Legends ranked leaderboard for ${SITE_CONFIG.discordServerName}`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-gray-50 text-gray-900 antialiased dark:bg-[#0a0b0e] dark:text-gray-100">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
