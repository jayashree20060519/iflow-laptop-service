import type { SupabaseClient } from "@supabase/supabase-js";

export type AdminBookingRow = {
  id: string;
  booking_reference: string;
  customer_name: string;
  phone: string;
  service_required: string;
  branch: string | null;
  service_mode: string | null;
  created_at: string | null;
  preferred_date: string | null;
  status: "Pending" | "Confirmed" | "Completed" | "Cancelled";
};

export type AdminReviewRow = {
  id: string;
  customer_name: string;
  rating: number;
  review: string;
  status: "Approved" | "Pending" | "Hidden";
};

export type AdminEnquiryRow = {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  message: string;
  created_at: string | null;
  status: "New" | "Read" | "Replied" | "Closed";
};

export type AdminRecoveryRow = {
  id: string;
  customer_name: string;
  phone: string;
  email: string | null;
  storage_device: string;
  problem_type: string;
  branch: "OMR" | "ECR";
  message: string | null;
  created_at: string | null;
  status: string;
};

export type AdminServiceRow = {
  id: string;
  service_name: string;
  category: string | null;
  is_active: boolean;
};

export async function loadAdminData(supabase: SupabaseClient) {
  const [
    bookingsResult,
    reviewsResult,
    enquiriesResult,
    recoveryResult,
    servicesResult,
  ] = await Promise.all([
    supabase
      .from("bookings")
      .select("*")
      .order("created_at", { ascending: false }),

    supabase
      .from("reviews")
      .select("*")
      .order("created_at", { ascending: false }),

    supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false }),

    supabase
      .from("data_recovery_requests")
      .select("*")
      .order("created_at", { ascending: false }),

    supabase
      .from("services")
      .select("*")
      .order("display_order", { ascending: true }),
  ]);

  const results = [
    bookingsResult,
    reviewsResult,
    enquiriesResult,
    recoveryResult,
    servicesResult,
  ];

  const tableNames = [
    "bookings",
    "reviews",
    "enquiries",
    "data_recovery_requests",
    "services",
  ];

  results.forEach((result, index) => {
    if (result.error) {
      console.error(
        `Admin ${tableNames[index]} query failed:`,
        result.error.message
      );
    }
  });

  return {
    bookings: (bookingsResult.data ?? []) as AdminBookingRow[],
    reviews: (reviewsResult.data ?? []) as AdminReviewRow[],
    enquiries: (enquiriesResult.data ?? []) as AdminEnquiryRow[],
    dataRecoveryRequests: (recoveryResult.data ?? []) as AdminRecoveryRow[],
    services: (servicesResult.data ?? []) as AdminServiceRow[],
  };
}
