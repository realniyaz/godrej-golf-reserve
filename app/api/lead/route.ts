import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, phone, email, countryCode, source } = body;

    if (!name || !phone) {
      return NextResponse.json(
        { error: "Name and Phone number are required." },
        { status: 400 }
      );
    }

    const formattedPhone = countryCode
      ? `${countryCode.startsWith("+") ? countryCode : `+${countryCode}`} ${phone}`
      : phone;

    /* ======================================================================
       LEADRAT CRM INTEGRATION (COMMENTED OUT — RESEND ONLY ACTIVE)
       ======================================================================
    const cleanedMobile = phone.replace(/\D/g, "").slice(-10);
    const cleanCountryCode = (countryCode || "91").replace(/\D/g, "") || "91";

    const now = new Date();
    const istDate = new Date(
      now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" })
    );
    const pad = (n: number) => String(n).padStart(2, "0");
    const submittedDate = `${pad(istDate.getDate())}-${pad(
      istDate.getMonth() + 1
    )}-${String(istDate.getFullYear()).slice(-2)}`;
    const submittedTime = `${pad(istDate.getHours())}:${pad(
      istDate.getMinutes()
    )}:${pad(istDate.getSeconds())}`;

    try {
      await fetch("https://connect.leadrat.com/api/v1/integration/Website", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "API-Key":
            process.env.LEADRAT_API_KEY ||
            "YTBlMzgxODItZWU0NC00M2I1LThhNDQtZWVlOTg3M2I0ZmFl",
        },
        body: JSON.stringify([
          {
            name: name.trim(),
            mobile: cleanedMobile,
            email: (email || "").trim(),
            countryCode: cleanCountryCode,
            project: "Godrej Golf Reserve",
            property: "Apartment",
            propertyType: "1, 2 & 3 BHK Golf Residences",
            notes: `Source: Godrej Golf Reserve Landing Page | Form: ${
              source || "Website Enquiry"
            }`,
            submittedDate,
            submittedTime,
            subsource: "Website Direct",
            leadStatus: "New",
          },
        ]),
      });
    } catch (crmError) {
      console.error("LeadRat CRM Integration Error:", crmError);
    }
    ====================================================================== */

    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json(
        { error: "Missing RESEND_API_KEY environment variable." },
        { status: 500 }
      );
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const fromEmail =
      process.env.RESEND_FROM_EMAIL ||
      "Godrej Golf Reserve <onboarding@resend.dev>";
    const toEmail =
      process.env.LEAD_RECIPIENT_EMAIL ||
      process.env.LEAD_NOTIFICATION_EMAIL ||
      "realtyfmleads@gmail.com";

    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      subject: `New Lead: ${name} — Godrej Golf Reserve`,
      html: `
        <div style="font-family: Arial, sans-serif; background: #F9F8F5; color: #111111; padding: 28px; border: 1px solid #E5E1D8; border-radius: 6px; max-width: 580px; margin: 0 auto;">
          <div style="border-bottom: 2px solid #B68D40; padding-bottom: 12px; margin-bottom: 18px;">
            <span style="font-size: 11px; text-transform: uppercase; letter-spacing: 2px; color: #96712C; font-weight: bold;">
              Godrej Golf Reserve • Greater Noida
            </span>
            <h2 style="color: #111111; margin: 6px 0 0 0; font-family: Georgia, serif; font-size: 22px;">
              New Website Lead Inquiry
            </h2>
          </div>

          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr>
              <td style="padding: 9px 0; color: #5A5D5A; width: 140px; font-weight: bold;">Full Name:</td>
              <td style="padding: 9px 0; color: #111111; font-weight: bold;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 9px 0; color: #5A5D5A; font-weight: bold;">Phone Number:</td>
              <td style="padding: 9px 0; color: #111111;">
                <a href="tel:${formattedPhone}" style="color: #5A9618; text-decoration: none; font-weight: bold;">${formattedPhone}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 9px 0; color: #5A5D5A; font-weight: bold;">Email Address:</td>
              <td style="padding: 9px 0; color: #111111;">${email || "Not provided"}</td>
            </tr>
            <tr>
              <td style="padding: 9px 0; color: #5A5D5A; font-weight: bold;">Form Source:</td>
              <td style="padding: 9px 0; color: #96712C; font-weight: bold;">${source || "Landing Page Form"}</td>
            </tr>
          </table>

          <p style="font-size: 11px; color: #71717A; margin-top: 22px; border-top: 1px solid #E5E1D8; padding-top: 12px;">
            Dispatched via Resend to ${toEmail} • UP RERA: UPRERAPRJ800585/12/2026
          </p>
        </div>
      `,
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, id: data?.id }, { status: 200 });
  } catch (err: unknown) {
    console.error("Lead API Route Error:", err);
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Failed to dispatch lead email.",
      },
      { status: 500 }
    );
  }
}