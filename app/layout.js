import { Instrument_Serif, Montserrat } from "next/font/google";
import SmoothScroll from "@/components/animations/SmoothScroll";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

// Main font for all text. Connected to Tailwind in styles/theme.css.
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

// Italic serif for highlighted words in headings (.heading-accent).
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
});

export const metadata = {
  title: "Medbillz | Medical Billing Services",
  description:
    "Medbillz follows up and recovers for independent practices in every specialty, with a weekly report on every denied claim.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body>
        {/* The header is fixed, so it stays outside the smooth-scrolling content. */}
        <Header />
        <SmoothScroll>
          <main className="site-main">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
