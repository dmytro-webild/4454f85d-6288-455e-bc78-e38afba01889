import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Nunito_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Auto Riparazione | Gestione Danni & Verniciatura Eco-Friendly',
  description: 'Riparazione auto senza stress in Italia. Offriamo verniciatura ecologica, auto di cortesia gratuita e gestione completa dei sinistri a zero anticipo. Preventivi veloci via foto.',
  keywords: ["auto riparazione, gestione danni auto, carrozzeria, verniciatura ecologica, auto sostitutiva, sinistri assicurativi, preventivo auto, Italia"],
  openGraph: {
    "title": "Auto Riparazione | Gestione Danni & Verniciatura Eco-Friendly",
    "description": "Riparazione auto senza stress in Italia. Offriamo verniciatura ecologica, auto di cortesia gratuita e gestione completa dei sinistri a zero anticipo. Preventivi veloci via foto.",
    "url": "https://www.autoriparazioni.com",
    "siteName": "Auto Riparazioni",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/coworkers-car-service-using-professional-mechanical-tool-repair-broken-engine-efficient-workers-garage-repairing-client-automobile-ensuring-optimal-automotive-performance-close-up_482257-73057.jpg",
        "alt": "Damaged car in a modern auto repair shop"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Auto Riparazione | Gestione Danni & Verniciatura Eco-Friendly",
    "description": "Riparazione auto senza stress in Italia. Offriamo verniciatura ecologica, auto di cortesia gratuita e gestione completa dei sinistri a zero anticipo. Preventivi veloci via foto.",
    "images": [
      "http://img.b2bpic.net/free-photo/coworkers-car-service-using-professional-mechanical-tool-repair-broken-engine-efficient-workers-garage-repairing-client-automobile-ensuring-optimal-automotive-performance-close-up_482257-73057.jpg"
    ]
  },
};

const nunitoSans = Nunito_Sans({
  variable: "--font-nunito-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${nunitoSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
