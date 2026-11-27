import { NextResponse } from "next/server";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { sendAdminNotification } from "@/lib/email";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { name, rating, review } = body;

    if (
      typeof name !== "string" ||
      !name.trim() ||
      name.trim().length > 120 ||
      !Number.isInteger(rating) ||
      rating < 1 ||
      rating > 5 ||
      typeof review !== "string" ||
      !review.trim() ||
      review.trim().length > 2000
    ) {
      return NextResponse.json(
        { success: false, message: "Please enter valid review details." },
        { status: 400 }
      );
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseSecretKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !supabaseSecretKey) {
      console.error("Supabase server environment variables are missing.");
      return NextResponse.json(
        { success: false, message: "Review service is not configured." },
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
      .from("reviews")
      .insert({
        customer_name: name.trim(),
        rating,
        review: review.trim(),
        status: "Pending",
      })
      .select("id")
      .single();

    if (error || !data) {
      console.error("Review insert failed:", error?.message);
      return NextResponse.json(
        { success: false, message: "Unable to submit your review. Please try again." },
        { status: 500 }
      );
    }

    const notificationSent = await sendAdminNotification({
      subject: `New Customer Review - ${name.trim()}`,
      heading: "New Customer Review Received",
      fields: [
        { label: "Customer Name", value: name.trim() },
        { label: "Rating", value: `${rating} / 5 stars` },
        { label: "Review", value: review.trim() },
        { label: "Status", value: "Pending Approval" },
      ],
    });

    return NextResponse.json({
      success: true,
      notificationSent,
      message: "Your review has been submitted successfully.",
    });
  } catch (error) {
    console.error("Review API error:", error);
    return NextResponse.json(
      { success: false, message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
