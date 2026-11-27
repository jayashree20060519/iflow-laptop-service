import { NextResponse } from "next/server";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { sendAdminNotification } from "@/lib/email";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      customerName,
      phone,
      email,
      storageDevice,
      problemType,
      branch,
      message,
    } = body;

    if (
      typeof customerName !== "string" ||
      !customerName.trim() ||
      customerName.trim().length > 120 ||
      typeof phone !== "string" ||
      !/^\d{10}$/.test(phone.trim()) ||
      typeof storageDevice !== "string" ||
      !storageDevice.trim() ||
      typeof problemType !== "string" ||
      !problemType.trim() ||
      !["OMR", "ECR"].includes(branch)
    ) {
      return NextResponse.json(
        { success: false, message: "Please check all required details." },
        { status: 400 }
      );
    }

    if (
      email &&
      (typeof email !== "string" ||
        email.length > 254 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    ) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (
      message !== undefined &&
      message !== null &&
      (typeof message !== "string" || message.length > 2000)
    ) {
      return NextResponse.json(
        { success: false, message: "Issue description is too long." },
        { status: 400 }
      );
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseSecretKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !supabaseSecretKey) {
      console.error("Supabase server environment variables are missing.");
      return NextResponse.json(
        { success: false, message: "Request service is not configured." },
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

    const { data, error } = await supabase
      .from("data_recovery_requests")
      .insert({
        customer_name: customerName.trim(),
        phone: phone.trim(),
        email: email?.trim() || null,
        storage_device: storageDevice.trim(),
        problem_type: problemType.trim(),
        branch,
        message: message?.trim() || null,
        status: "Received",
      })
      .select("id")
      .single();

    if (error || !data) {
      console.error("Data recovery insert failed:", error?.message);
      return NextResponse.json(
        {
          success: false,
          message:
            process.env.NODE_ENV === "development"
              ? `Database error: ${error?.message || "No request returned."}`
              : "Unable to submit your request. Please try again.",
        },
        { status: 500 }
      );
    }

    const notificationSent = await sendAdminNotification({
      subject: `New Data Recovery Request - ${customerName.trim()}`,
      heading: "New Data Recovery Request Received",
      replyTo: email?.trim() || null,
      fields: [
        { label: "Customer Name", value: customerName.trim() },
        { label: "Phone", value: phone.trim() },
        { label: "Email", value: email?.trim() || "Not provided" },
        { label: "Storage Device", value: storageDevice.trim() },
        { label: "Problem Type", value: problemType.trim() },
        { label: "Branch", value: branch },
        { label: "Message", value: message?.trim() || "Not provided" },
        { label: "Status", value: "Received" },
      ],
    });

    return NextResponse.json({
      success: true,
      notificationSent,
      message: "Your data recovery request has been submitted successfully.",
    });
  } catch (error) {
    console.error("Data recovery API error:", error);
    return NextResponse.json(
      { success: false, message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
