
"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { createClient } from "@/lib/supabase/client";

type BookingDetails = {
  booking_reference: string;
  service_required: string;
  preferred_date: string | null;
  preferred_time: string | null;
  status: string;
  created_at: string;
};

export default function TrackBooking() {
  const [bookingReference, setBookingReference] = useState("");
  const [phone, setPhone] = useState("");
  const [booking, setBooking] = useState<BookingDetails | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [searched, setSearched] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setErrorMessage("");
    setBooking(null);
    setSearched(false);

    const cleanReference = bookingReference.trim().toUpperCase();
    const cleanPhone = phone.replace(/\D/g, "");

    if (!cleanReference) {
      setErrorMessage("Please enter your booking reference.");
      setLoading(false);
      return;
    }

    if (cleanPhone.length !== 10) {
      setErrorMessage("Please enter your registered 10-digit phone number.");
      setLoading(false);
      return;
    }

    try {
      const supabase = createClient();

      const { data, error } = await supabase.rpc("track_booking", {
        p_booking_reference: cleanReference,
        p_phone: cleanPhone,
      });

      if (error) {
        console.error("Booking tracking error:", error);
        throw error;
      }

      const result = data as unknown as BookingDetails | null;

      if (!result) {
        setErrorMessage(
          "No booking found. Please check your booking reference and registered phone number."
        );
      } else {
        setBooking(result);
      }

      setSearched(true);
    } catch (error) {
      console.error("Unable to track booking:", error);

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to retrieve your booking. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  function formatDate(date: string | null) {
    if (!date) return "Not provided";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  }

  function getStatusStyle(status: string) {
    switch (status.toLowerCase()) {
      case "completed":
        return "bg-green-100 text-green-700";

      case "confirmed":
        return "bg-blue-100 text-blue-700";

      case "cancelled":
        return "bg-red-100 text-red-700";

      default:
        return "bg-yellow-100 text-yellow-700";
    }
  }

  return (
    <main className="min-h-screen bg-[#F5F8F2]">
      <Navbar />

      <section className="bg-gradient-to-r from-[#E5F0DC] via-[#F5F8F2] to-[#EAF3E3] px-6 py-16 text-center">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-[#6FAE20]">
          iFLOW SYSTEMS
        </p>

        <h1 className="text-4xl font-extrabold text-[#303B2B] sm:text-5xl">
          Track Your Service
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-base text-[#626B5E] sm:text-lg">
          Check the latest status of your laptop service request.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-12">
        <div className="rounded-3xl border border-[#E5EDE0] bg-white p-6 shadow-xl sm:p-10">
          <div className="mb-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EAF5E0] text-3xl">
              🔎
            </div>

            <h2 className="mt-5 text-2xl font-bold text-[#303B2B]">
              Find Your Booking
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Enter your booking reference and the phone number used when
              booking your service.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="bookingReference"
                className="mb-2 block text-sm font-semibold text-[#394334]"
              >
                Booking Reference *
              </label>

              <input
                id="bookingReference"
                type="text"
                required
                value={bookingReference}
                onChange={(e) => setBookingReference(e.target.value)}
                placeholder="Example: IFLOW-XXXXXXXX"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 uppercase outline-none transition focus:border-[#80C41C] focus:ring-2 focus:ring-[#E5F0DC]"
              />
            </div>

            <div>
              <label
                htmlFor="phone"
                className="mb-2 block text-sm font-semibold text-[#394334]"
              >
                Registered Phone Number *
              </label>

              <input
                id="phone"
                type="tel"
                required
                inputMode="numeric"
                maxLength={10}
                value={phone}
                onChange={(e) =>
                  setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                }
                placeholder="Enter your 10-digit mobile number"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-[#80C41C] focus:ring-2 focus:ring-[#E5F0DC]"
              />
            </div>

            {errorMessage && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
              >
                {errorMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-gradient-to-r from-[#80C41C] to-[#69A91B] px-8 py-4 font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Checking Your Booking..." : "Track My Service"}
            </button>
          </form>

          {searched && booking && (
            <div className="mt-8 rounded-2xl border border-[#CFE5BD] bg-[#F8FCF5] p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-xl font-bold text-[#303B2B]">
                  Booking Details
                </h3>

                <span
                  className={`rounded-full px-4 py-2 text-xs font-bold ${getStatusStyle(
                    booking.status
                  )}`}
                >
                  {booking.status}
                </span>
              </div>

              <div className="mt-6 space-y-4">
                <div className="border-b border-[#E5EDE0] pb-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Booking Reference
                  </p>
                  <p className="mt-1 break-all font-bold text-[#568C15]">
                    {booking.booking_reference}
                  </p>
                </div>

                <div className="border-b border-[#E5EDE0] pb-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Service Required
                  </p>
                  <p className="mt-1 font-semibold text-[#303B2B]">
                    {booking.service_required}
                  </p>
                </div>

                <div className="border-b border-[#E5EDE0] pb-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Preferred Date
                  </p>
                  <p className="mt-1 font-semibold text-[#303B2B]">
                    {formatDate(booking.preferred_date)}
                  </p>
                </div>

                <div className="border-b border-[#E5EDE0] pb-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Preferred Time
                  </p>
                  <p className="mt-1 font-semibold text-[#303B2B]">
                    {booking.preferred_time || "Not provided"}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Booking Created
                  </p>
                  <p className="mt-1 font-semibold text-[#303B2B]">
                    {new Date(booking.created_at).toLocaleString("en-IN")}
                  </p>
                </div>
              </div>

              <p className="mt-6 rounded-xl bg-[#EAF5E0] p-4 text-sm leading-6 text-[#527D24]">
                Your booking status is shown above. Please check again later
                for updates from our service team.
              </p>
            </div>
          )}

          <div className="mt-8 text-center">
            <Link
              href="/book-service"
              className="text-sm font-bold text-[#568C15] transition hover:text-[#80C41C]"
            >
              ← Back to Book a Service
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
