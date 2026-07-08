import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import MobileCallBar from "@/components/mobile-call-bar";

const serif = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Pioneer Heating, Cooling, Electrical & Plumbing | Nashville, TN",
    template: "%s | Pioneer Heating, Cooling, Electrical & Plumbing",
  },
  description: "Nashville's trusted home services team for 45+ years. 24/7 emergency service, free estimates, clear explanations. Call (615) 502-6964 today!",
  metadataBase: new URL("https://callpioneer.com"), // placeholder production domain
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Pioneer Heating, Cooling, Electrical & Plumbing | Nashville, TN",
    description: "Nashville's legacy contractor for over 45 years. AC, furnace, plumbing, and electrical repairs. Free estimates and 24/7 service.",
    url: "/",
    siteName: "Pioneer Heating, Cooling, Electrical & Plumbing",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} scroll-smooth`}>
      <body className="bg-brand-warm text-slate-800 antialiased flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow pb-16 md:pb-0">{children}</main>
        <Footer />
        <MobileCallBar />
      </body>
    </html>
  );
}
