"use client"

import { useBooking } from "@/components/booking-modal"

interface Props {
  className?: string
  children?: React.ReactNode
  page?: string
}

export default function BookNowButton({ className, children, page }: Props) {
  const { open } = useBooking()

  return (
    <button
      onClick={() => open(page)}
      className={className || "btn-primary"}
    >
      {children || "Book Now"}
    </button>
  )
}
