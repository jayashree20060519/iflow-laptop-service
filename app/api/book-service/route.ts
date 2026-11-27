
import { NextResponse } from "next/server";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });
}

function validText(value: unknown, maxLength: number) {
  return (
    typeof value === "string" &&
    value.trim().length > 0 &&
    value.trim().length <= maxLength
  );
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { success: false, message: "Invalid booking details." },
        { status: 400 }
      );
    }

    const {
      customerName,
      phone,
      email,
      laptopBrand,
      serviceRequired,
      problem,
      branch,
      serviceMode,
      preferredDate,
      preferredTime,
      address,
    } = body;

    // Validate required fields
    if (
      !validText(customerName, 120) ||
      !validText(phone, 10) ||
      !/^\d{10}$/.test(phone) ||
      !validText(laptopBrand, 80) ||
      !validText(serviceRequired, 120) ||
      !validText(problem, 2000) ||
      !["OMR", "ECR"].includes(branch) ||
      !["Branch Visit", "Pickup & Drop"].includes(serviceMode)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please check the booking details.",
        },
        { status: 400 }
      );
    }

    // Validate optional email
    if (
      email !== null &&
      email !== undefined &&
      email !== "" &&
      (
        typeof email !== "string" ||
        email.length > 254 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      )
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    // Validate pickup address
    if (
      serviceMode === "Pickup & Drop" &&
      !validText(address, 1000)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter your pickup address.",
        },
        { status: 400 }
      );
    }

    // Validate preferred date
    if (
      preferredDate !== null &&
      preferredDate !== undefined &&
      preferredDate !== "" &&
      (
        typeof preferredDate !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)
      )
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid preferred date.",
        },
        { status: 400 }
      );
    }

    // Validate preferred time
    if (
      preferredTime !== null &&
      preferredTime !== undefined &&
      preferredTime !== "" &&
      (
        typeof preferredTime !== "string" ||
        preferredTime.length > 80
      )
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid preferred time.",
        },
        { status: 400 }
      );
    }

    // Server-only Supabase configuration
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseSecretKey =
      process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !supabaseSecretKey) {
      console.error(
        "Supabase server environment variables are missing."
      );

      return NextResponse.json(
        {
          success: false,
          message: "Booking service is not configured.",
        },
        { status: 500 }
      );
    }

    // Server-side Supabase client
    const supabase = createSupabaseClient(
      supabaseUrl,
      supabaseSecretKey,
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      }
    );

    // STEP 1: Save booking in Supabase
    const { data, error } = await supabase
      .from("bookings")
      .insert({
        customer_name: customerName.trim(),
        phone,
        email: email?.trim() || null,
        laptop_brand: laptopBrand.trim(),
        service_required: serviceRequired.trim(),
        problem: problem.trim(),
        branch,
        service_mode: serviceMode,
        preferred_date: preferredDate || null,
        preferred_time: preferredTime || null,
        address:
          serviceMode === "Pickup & Drop"
            ? address.trim()
            : null,
        status: "Pending",
      })
      .select("booking_reference")
      .single();

    if (error || !data) {
      console.error("Supabase booking insert failed:", {
        message: error?.message,
        code: error?.code,
        details: error?.details,
        hint: error?.hint,
      });

      return NextResponse.json(
        {
          success: false,
          message:
            process.env.NODE_ENV === "development"
              ? `Database error: ${
                  error?.message || "No booking data returned."
                } (Code: ${error?.code || "UNKNOWN"})`
              : "Unable to save your booking. Please try again.",
        },
        { status: 500 }
      );
    }

    const bookingReference = data.booking_reference;

    // STEP 2: Send notification to both administrators
    let notificationSent = false;

    try {
      const gmailUser = process.env.GMAIL_USER;
      const gmailPassword = process.env.GMAIL_APP_PASSWORD;
      const adminEmail = process.env.ADMIN_EMAIL;
      const secondAdminEmail = process.env.SECOND_ADMIN_EMAIL;

      if (
        gmailUser &&
        gmailPassword &&
        adminEmail &&
        secondAdminEmail
      ) {
        // Gmail SMTP configuration
        const transporter = nodemailer.createTransport({
          host: "smtp.gmail.com",
          port: 465,
          secure: true,
          auth: {
            user: gmailUser.trim(),
            pass: gmailPassword.replace(/\s/g, ""),
          },
        });

        const safe = (value: unknown) =>
          escapeHtml(
            typeof value === "string" && value.trim()
              ? value.trim()
              : "Not provided"
          );

        const emailHtml = `
          <div style="font-family:Arial,sans-serif;color:#26382B;max-width:650px;margin:auto;padding:20px;">

            <div style="background:#80C41C;padding:20px;border-radius:12px 12px 0 0;">
              <h2 style="color:white;margin:0;">iFLOW Systems</h2>
              <p style="color:white;margin:6px 0 0;">
                New Service Booking Received
              </p>
            </div>

            <div style="border:1px solid #E1E8DC;padding:22px;border-radius:0 0 12px 12px;">

              <h3 style="color:#568C15;">Booking Details</h3>

              <p><strong>Booking Reference:</strong> ${safe(bookingReference)}</p>
              <p><strong>Customer Name:</strong> ${safe(customerName)}</p>
              <p><strong>Phone:</strong> ${safe(phone)}</p>
              <p><strong>Email:</strong> ${safe(email)}</p>

              <hr style="border:none;border-top:1px solid #E1E8DC;margin:20px 0;">

              <h3 style="color:#568C15;">Service Information</h3>

              <p><strong>Laptop Brand:</strong> ${safe(laptopBrand)}</p>
              <p><strong>Service Required:</strong> ${safe(serviceRequired)}</p>
              <p><strong>Problem:</strong><br>${safe(problem)}</p>
              <p><strong>Branch:</strong> ${safe(branch)}</p>
              <p><strong>Service Mode:</strong> ${safe(serviceMode)}</p>
              <p><strong>Preferred Date:</strong> ${safe(preferredDate)}</p>
              <p><strong>Preferred Time:</strong> ${safe(preferredTime)}</p>
              <p><strong>Pickup Address:</strong> ${safe(
                serviceMode === "Pickup & Drop"
                  ? address
                  : "Branch visit"
              )}</p>

              <hr style="border:none;border-top:1px solid #E1E8DC;margin:20px 0;">

              <p style="font-size:13px;color:#788174;">
                Automated notification from the iFLOW Systems website.
              </p>

            </div>
          </div>
        `;

        const recipients = [
          adminEmail.trim(),
          secondAdminEmail.trim(),
        ];

        const info = await transporter.sendMail({
          from: `"iFLOW Systems Website" <${gmailUser.trim()}>`,
          to: recipients,
          replyTo: email?.trim() || undefined,
          subject: `New Service Booking - ${bookingReference}`,
          html: emailHtml,
        });

        console.log("Admin notification sent:", info.messageId);

        notificationSent = true;
      } else {
        console.error(
          "One or more email environment variables are missing.",
          {
            gmailUser: Boolean(gmailUser),
            gmailPassword: Boolean(gmailPassword),
            adminEmail: Boolean(adminEmail),
            secondAdminEmail: Boolean(secondAdminEmail),
          }
        );
      }
    } catch (emailError) {
      console.error(
        "Booking saved, but admin email failed:",
        emailError
      );
    }

    // STEP 3: Return successful booking response
    return NextResponse.json({
      success: true,
      bookingReference,
      notificationSent,
    });

  } catch (error) {
    console.error("Book service API error:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          process.env.NODE_ENV === "development" &&
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      },
      { status: 500 }
    );
  }
}
