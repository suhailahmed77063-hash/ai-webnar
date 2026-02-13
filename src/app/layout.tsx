import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "next-themes";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Builder - Build Full-Stack Apps with AI",
  description: "Transform your ideas into production-ready applications. AI Builder generates complete full-stack code with authentication, database, and deployment in minutes.",
  keywords: ["AI", "Next.js", "TypeScript", "Full-Stack", "Code Generation", "GPT-4", "Claude", "Gemini"],
  authors: [{ name: "AI Builder Team" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "AI Builder - Build Full-Stack Apps with AI",
    description: "Transform your ideas into production-ready applications with AI",
    siteName: "AI Builder",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Builder - Build Full-Stack Apps with AI",
    description: "Transform your ideas into production-ready applications with AI",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
