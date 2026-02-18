import { NextRequest, NextResponse } from "next/server"
import nodemailer from "nodemailer"

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const {
      fullName,
      email,
      phone,
      arrivalDate,
      groupSize,
      children,
      childrenCount,
      days,
      budget,
      requirements,
      page,
    } = body

    if (!fullName || !email) {
      return NextResponse.json({ error: "Name and email are required" }, { status: 400 })
    }

    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: #1B5E8C; padding: 24px; border-radius: 12px 12px 0 0;">
          <h1 style="color: white; margin: 0; font-size: 22px;">New Booking Inquiry</h1>
          <p style="color: rgba(255,255,255,0.7); margin: 8px 0 0; font-size: 14px;">
            From: ${page || "Website"}
          </p>
        </div>
        <div style="background: #f9f9f9; padding: 24px; border-radius: 0 0 12px 12px;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-weight: bold; color: #333; width: 40%;">Full Name</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; color: #555;">${fullName}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-weight: bold; color: #333;">Email</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; color: #555;">${email}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-weight: bold; color: #333;">Phone</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; color: #555;">${phone || "Not provided"}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-weight: bold; color: #333;">Arrival Date</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; color: #555;">${arrivalDate || "Flexible"}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-weight: bold; color: #333;">Group Size</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; color: #555;">${groupSize || "Not specified"} people</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-weight: bold; color: #333;">Children</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; color: #555;">${children === "yes" ? `Yes, ${childrenCount || 0} children` : "No"}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-weight: bold; color: #333;">Duration</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; color: #555;">${days || "Not specified"} days</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; font-weight: bold; color: #333;">Budget Level</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #eee; color: #555;">${budget || "Not specified"}</td>
            </tr>
            ${requirements ? `
            <tr>
              <td style="padding: 10px 0; font-weight: bold; color: #333; vertical-align: top;">Special Requirements</td>
              <td style="padding: 10px 0; color: #555;">${requirements}</td>
            </tr>` : ""}
          </table>
        </div>
      </div>
    `

    await transporter.sendMail({
      from: `"Mmary Bookings" <${process.env.GMAIL_USER}>`,
      to: "mmarywildexpedition@gmail.com",
      replyTo: email,
      subject: `New Booking Inquiry from ${fullName}`,
      html: htmlContent,
    })

    return NextResponse.json({ success: true })
  } catch (error: any) {
    console.error("Booking email error:", error)
    return NextResponse.json({ error: "Failed to send. Please try again." }, { status: 500 })
  }
}
