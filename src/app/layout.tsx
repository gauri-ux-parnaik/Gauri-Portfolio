import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gauri | Design Researcher",
  description:
    "Gauri — UX Designer and Researcher. Blending psychology, design, and strategy to make experiences effortless and meaningful.",
  keywords: [
    "Gauri",
    "UX Researcher",
    "UX Designer",
    "Design Researcher",
    "Portfolio",
    "User Experience",
    "Human Centered Design",
  ],
  authors: [{ name: "Gauri" }],
  openGraph: {
    title: "Gauri | Design Researcher",
    description:
      "Blending psychology, design, and strategy to make experiences effortless and meaningful.",
    type: "website",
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
        className={`${poppins.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
