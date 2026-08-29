import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import SplashCursor from "@/components/ui/splash-cursor";
import { coupleData } from "@/lib/couple-data";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: `${coupleData.partnerOne} & ${coupleData.partnerTwo} are getting married`,
  description: `Join us as we celebrate our wedding on ${coupleData.weddingDateLabel}. RSVP, event details, and our story.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jost.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Toaster position="top-center" richColors />
        <SplashCursor
          DENSITY_DISSIPATION={1.2}
          PRESSURE={0.3}
          COLOR_UPDATE_SPEED={14}
          RAINBOW_MODE={false}
          COLOR="#ffd561"
        />
      </body>
    </html>
  );
}
