import { Bebas_Neue, Space_Grotesk } from "next/font/google";
import SmoothScroll from "@/components/animations/SmoothScroll";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Toasts from "@/components/layout/Toasts";
import "./globals.css";

// Main font for all text. Connected to Tailwind in styles/theme.css.
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

// Display font for headings (.heading-1 to .heading-4 and big titles).
const bebasNeue = Bebas_Neue({
  variable: "--font-bebas-neue",
  subsets: ["latin"],
  weight: "400",
});

export const metadata = {
  title: "Medbillz | Medical Billing Services",
  description:
    "Medbillz follows up and recovers for independent practices in every specialty, with a weekly report on every denied claim.",
  icons: {
    icon: { url: "/images/favicon.png", type: "image/png" },
    apple: "/images/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${bebasNeue.variable} h-full antialiased`}
    >
      <body>
        {/* The header is fixed, so it stays outside the smooth-scrolling content. */}
        <Header />
        <SmoothScroll>
          <main className="site-main">{children}</main>
          <Footer />
        </SmoothScroll>
        <Toasts />
      </body>
    </html>
  );
}
