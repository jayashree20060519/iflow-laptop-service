import { NextResponse } from "next/server";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { sendAdminNotification } from "@/lib/email";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, email, message } = body;

    if (
      typeof name !== "string" ||
      !name.trim() ||
      name.trim().length > 120 ||
      typeof phone !== "string" ||
      !phone.trim() ||
      phone.trim().length > 25 ||
      !/^[+\d\s()-]{7,25}$/.test(phone.trim()) ||
      typeof message !== "string" ||
      !message.trim() ||
      message.trim().length > 2000 ||
      (email !== undefined &&
        email !== null &&
        (typeof email !== "string" ||
          email.trim().length > 254 ||
          (email.trim() !== "" &&
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))))
    ) {
      return NextResponse.json(
        { success: false, message: "Please enter valid enquiry details." },
        { status: 400 }
      );
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseSecretKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !supabaseSecretKey) {
      console.error("Supabase server environment variables are missing.");
      return NextResponse.json(
        { success: false, message: "Enquiry service is not configured." },
        { status: 500 }
      );
    }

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

    const enquiryEmail =
      typeof email === "string" && email.trim()
        ? email.trim()
        : null;

    const { data, error } = await supabase
      .from("enquiries")
      .insert({
        name: name.trim(),
        phone: phone.trim(),
        email: enquiryEmail,
        message: message.trim(),
        status: "New",
      })
      .select("id")
      .single();

    if (error || !data) {
      console.error("Enquiry insert failed:", error?.message);
      return NextResponse.json(
        { success: false, message: "Unable to submit your enquiry. Please try again." },
        { status: 500 }
      );
    }

    const notificationSent = await sendAdminNotification({
      subject: `New Customer Enquiry - ${name.trim()}`,
      heading: "New Customer Enquiry Received",
      replyTo: enquiryEmail,
      fields: [
        { label: "Customer Name", value: name.trim() },
        { label: "Phone", value: phone.trim() },
        { label: "Email", value: enquiryEmail || "Not provided" },
        { label: "Laptop Issue", value: message.trim() },
        { label: "Status", value: "New" },
      ],
    });

    return NextResponse.json({
      success: true,
      notificationSent,
      message: "Your enquiry has been submitted successfully.",
    });
  } catch (error) {
    console.error("Enquiry API error:", error);
    return NextResponse.json(
      { success: false, message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
