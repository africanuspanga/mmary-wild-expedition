import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Plan your Tanzania safari with Mmary Wild Expedition. Get in touch for tailor-made safari itineraries, Zanzibar holidays, and Kilimanjaro trekking — our local experts reply within 24 hours.",
  alternates: {
    canonical: "/contact",
  },
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
