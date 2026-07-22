import type { Metadata } from "next"
import { Inter, Poppins } from "next/font/google"
import "./globals.css"
import SiteWrapper from "@/components/site-wrapper"
import StructuredData from "@/components/structured-data"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://www.mmarywildexpedition.com"),
  icons: {
    icon: "/Favicon.png",
    apple: "/Favicon.png",
  },
  title: {
    default: "Mmary Wild Expedition | Tanzania Safari & Wildlife Adventures",
    template: "%s | Mmary Wild Expedition",
  },
  description:
    "Experience unforgettable wildlife safaris, Zanzibar beach escapes, Mount Kilimanjaro trekking, and authentic cultural adventures in Tanzania with trusted local experts.",
  keywords: [
    "Tanzania safari",
    "Serengeti safari",
    "Ngorongoro safari",
    "Zanzibar holidays",
    "Mount Kilimanjaro trekking",
    "African safari Tanzania",
    "best safari company Tanzania",
    "Tanzania tour operator",
    "wildlife safari Tanzania",
    "Mmary Wild Expedition",
  ],
  authors: [{ name: "Mmary Wild Expedition" }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.mmarywildexpedition.com",
    siteName: "Mmary Wild Expedition",
    title: "Mmary Wild Expedition | Tanzania Safari & Wildlife Adventures",
    description:
      "Experience unforgettable wildlife safaris, Zanzibar beach escapes, and authentic cultural adventures in Tanzania.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Leopard resting in a tree on a Tanzania safari",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mmary Wild Expedition | Tanzania Safari & Wildlife Adventures",
    description:
      "Experience unforgettable wildlife safaris, Zanzibar beach escapes, and authentic cultural adventures in Tanzania.",
    images: ["/og-image.jpg"],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="min-h-screen flex flex-col">
        <StructuredData />
        <SiteWrapper>{children}</SiteWrapper>
      </body>
    </html>
  )
}
