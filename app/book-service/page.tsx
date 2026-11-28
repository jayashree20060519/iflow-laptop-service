
"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function BookService() {
  const [submitted, setSubmitted] = useState(false);
  const [minDate] = useState(() => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    return year + "-" + month + "-" + day;
  });
  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [bookingReference, setBookingReference] = useState("");
  const [serviceMode, setServiceMode] = useState("");


  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (saving) return;

    setErrorMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const customerName =
      formData.get("customerName")?.toString().trim() || "";

    const phone =
      formData.get("phone")?.toString().trim() || "";

    const email =
      formData.get("email")?.toString().trim() || "";

    const laptopBrand =
      formData.get("laptopBrand")?.toString().trim() || "";

    const serviceRequired =
      formData.get("serviceRequired")?.toString().trim() || "";

    const problem =
      formData.get("problem")?.toString().trim() || "";

    const branch =
      formData.get("branch")?.toString().trim() || "";

    const selectedServiceMode =
      formData.get("serviceMode")?.toString().trim() || "";

    const preferredDate =
      formData.get("preferredDate")?.toString().trim() || "";

    const preferredTime =
      formData.get("preferredTime")?.toString().trim() || "";

    const address =
      formData.get("address")?.toString().trim() || "";

    const cleanPhone = phone.replace(/\D/g, "");

    if (cleanPhone.length !== 10) {
      setErrorMessage("Please enter a valid 10-digit phone number.");
      return;
    }

    if (!branch) {
      setErrorMessage("Please select your preferred branch.");
      return;
    }

    if (!selectedServiceMode) {
      setErrorMessage("Please select your service mode.");
      return;
    }

    if (selectedServiceMode === "Pickup & Drop" && !address) {
      setErrorMessage("Please enter your pickup address.");
      return;
    }

    if (preferredDate && minDate && preferredDate < minDate) {
      setErrorMessage("Please select today or a future date.");
      return;
    }

    setSaving(true);
    const whatsappWindow = window.open("about:blank", "_blank");

    try {
      // Send the booking to our server API.
      // The API saves it in Supabase and then sends admin notifications.
      const response = await fetch("/api/book-service", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customerName,
          phone: cleanPhone,
          email: email || null,
          laptopBrand,
          serviceRequired,
          problem,
          branch,
          serviceMode: selectedServiceMode,
          preferredDate: preferredDate || null,
          preferredTime: preferredTime || null,
          address:
            selectedServiceMode === "Pickup & Drop"
              ? address
              : null,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to save your booking. Please try again."
        );
      }

      if (!result.bookingReference) {
        throw new Error(
          "Your booking was saved, but the booking reference was not returned. Please contact iFLOW Systems before submitting again."
        );
      }

      const reference = result.bookingReference;

      setBookingReference(reference);

      const whatsappMessage = `ðŸ”” NEW SERVICE BOOKING
â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”

ðŸŽ« BOOKING REFERENCE

${reference}

ðŸ‘¤ CUSTOMER DETAILS

Name: ${customerName}
Phone: ${cleanPhone}
Email: ${email || "Not provided"}

ðŸ’» LAPTOP DETAILS

Brand: ${laptopBrand}
Service: ${serviceRequired}

ðŸŒ¿ BRANCH DETAILS

Selected Branch: ${branch}
Service Mode: ${selectedServiceMode}

ðŸ“ ADDRESS

${
  selectedServiceMode === "Pickup & Drop"
    ? address
    : "Customer will visit the branch"
}

â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”

iFLOW SYSTEMS
New service request from website.

ðŸ“ž +91 78240 00011 / +91 99411 36404`;

      const whatsappUrl = `https://wa.me/917824000011?text=${encodeURIComponent(
        whatsappMessage
      )}`;

      if (whatsappWindow) {
        whatsappWindow.location.href = whatsappUrl;
      } else {
        window.open(whatsappUrl, "_blank");
      }

      setSubmitted(true);
      setServiceMode("");
      form.reset();

      if (!result.notificationSent) {
        console.warn(
          "Booking saved successfully, but admin email notification was not sent."
        );
      }
    } catch (error) {
      whatsappWindow?.close();
      console.error("Unable to submit booking:", error);

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setSaving(false);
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
          Book a Service
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-base text-[#626B5E] sm:text-lg">
          Tell us about your laptop problem and our team will get in touch
          with you shortly.
        </p>

        <div className="mt-5">
          <Link
            href="/track-booking"
            className="inline-flex items-center gap-2 rounded-full border border-[#80C41C] bg-white px-6 py-3 text-sm font-bold text-[#568C15] shadow-sm transition hover:bg-[#F0F8EA]"
          >
            Track Your Service â†’
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-12 lg:px-8">
        <div className="rounded-3xl border border-[#E5EDE0] bg-white p-6 shadow-xl sm:p-10">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#303B2B]">
              Service Details
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Please provide the details below so we can understand your
              requirement.
            </p>
          </div>

          {submitted ? (
            <div className="rounded-2xl border border-[#CFE5BD] bg-[#F0F8EA] p-8 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#80C41C] text-3xl text-white shadow-lg">
                âœ“
              </div>

              <h2 className="mt-5 text-2xl font-bold text-[#303B2B]">
                Service Request Submitted!
              </h2>

              <p className="mt-3 text-sm font-bold text-[#568C15]">
                Booking Reference: {bookingReference}
              </p>

              <p className="mx-auto mt-3 max-w-lg text-gray-600">
                Your booking has been saved successfully. WhatsApp has been
                opened with your service details. Please send the message to
                complete your request.
              </p>

              <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  href="/"
                  className="rounded-full bg-[#80C41C] px-7 py-3 font-bold text-white transition hover:bg-[#6FAE20]"
                >
                  Back to Home
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setBookingReference("");
                    setErrorMessage("");
                    setServiceMode("");
                  }}
                  className="rounded-full border border-gray-300 bg-white px-7 py-3 font-bold text-gray-700 transition hover:border-[#80C41C] hover:bg-[#F0F8EA]"
                >
                  Book Another Service
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="customerName"
                    className="mb-2 block text-sm font-semibold text-[#394334]"
                  >
                    Customer Name *
                  </label>

                  <input
                    id="customerName"
                    name="customerName"
                    type="text"
                    required
                    minLength={2}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-[#80C41C] focus:ring-2 focus:ring-[#E5F0DC]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-semibold text-[#394334]"
                  >
                    Phone Number *
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    inputMode="numeric"
                    maxLength={10}
                    pattern="[0-9]{10}"
                    placeholder="10-digit mobile number"
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-[#80C41C] focus:ring-2 focus:ring-[#E5F0DC]"
                  />

                  <p className="mt-1 text-[11px] text-gray-400">
                    Enter a valid 10-digit mobile number.
                  </p>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold text-[#394334]"
                  >
                    Email Address
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-[#80C41C] focus:ring-2 focus:ring-[#E5F0DC]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="laptopBrand"
                    className="mb-2 block text-sm font-semibold text-[#394334]"
                  >
                    Laptop Brand *
                  </label>

                  <select
                    id="laptopBrand"
                    name="laptopBrand"
                    required
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-[#80C41C] focus:ring-2 focus:ring-[#E5F0DC]"
                  >
                    <option value="">Select brand</option>
                    <option>Dell</option>
                    <option>HP</option>
                    <option>Lenovo</option>
                    <option>ASUS</option>
                    <option>Acer</option>
                    <option>Apple</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="serviceRequired"
                  className="mb-2 block text-sm font-semibold text-[#394334]"
                >
                  Service Required *
                </label>

                <select
                  id="serviceRequired"
                  name="serviceRequired"
                  required
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-[#80C41C] focus:ring-2 focus:ring-[#E5F0DC]"
                >
                  <option value="">Select service</option>
                  <option>Laptop Repair</option>
                  <option>Screen & Display</option>
                  <option>Battery Replacement</option>
                  <option>Charging Issue</option>
                  <option>Motherboard Repair</option>
                  <option>Keyboard & Touchpad</option>
                  <option>Hinge & Body Repair</option>
                  <option>Data Recovery</option>
                  <option>Overheating & Cleaning</option>
                  <option>Software & OS Support</option>
                  <option>SSD & RAM Upgrade</option>
                  <option>Other Issue</option>
                </select>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="branch"
                    className="mb-2 block text-sm font-semibold text-[#394334]"
                  >
                    Select Branch *
                  </label>

                  <select
                    id="branch"
                    name="branch"
                    required
                    defaultValue=""
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-[#80C41C] focus:ring-2 focus:ring-[#E5F0DC]"
                  >
                    <option value="">Choose your branch</option>
                    <option value="OMR">OMR Branch - Thoraipakkam</option>
                    <option value="ECR">ECR Branch - Neelankarai</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="serviceMode"
                    className="mb-2 block text-sm font-semibold text-[#394334]"
                  >
                    Service Mode *
                  </label>

                  <select
                    id="serviceMode"
                    name="serviceMode"
                    required
                    value={serviceMode}
                    onChange={(e) => setServiceMode(e.target.value)}
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-[#80C41C] focus:ring-2 focus:ring-[#E5F0DC]"
                  >
                    <option value="">Choose service mode</option>
                    <option value="Branch Visit">I will visit the branch</option>
                    <option value="Pickup & Drop">Pickup & Drop Service</option>
                  </select>
                </div>
              </div>

              {serviceMode === "Pickup & Drop" && (
                <div className="rounded-2xl border border-[#CFE5BD] bg-[#F0F8EA] p-5">
                  <h3 className="text-sm font-bold text-[#527D24]">
                    Pickup Address *
                  </h3>

                  <p className="mt-1 text-xs text-[#607A50]">
                    Our team will contact you to confirm pickup availability
                    and arrangements for your selected branch.
                  </p>

                  <textarea
                    id="address"
                    name="address"
                    required
                    minLength={5}
                    rows={3}
                    placeholder="Enter your complete pickup address"
                    className="mt-4 w-full resize-none rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-[#80C41C] focus:ring-2 focus:ring-[#E5F0DC]"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="problem"
                  className="mb-2 block text-sm font-semibold text-[#394334]"
                >
                  Describe Your Problem *
                </label>

                <textarea
                  id="problem"
                  name="problem"
                  required
                  minLength={5}
                  rows={5}
                  placeholder="Tell us about the laptop problem..."
                  className="w-full resize-none rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-[#80C41C] focus:ring-2 focus:ring-[#E5F0DC]"
                />

                <p className="mt-1 text-[11px] text-gray-400">
                  Example: Laptop is slow, overheating, screen not working,
                  charging issue, etc.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="preferredDate"
                    className="mb-2 block text-sm font-semibold text-[#394334]"
                  >
                    Preferred Date
                  </label>

                  <input
                    id="preferredDate"
                    name="preferredDate"
                    type="date"
                    min={minDate}
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-[#80C41C] focus:ring-2 focus:ring-[#E5F0DC]"
                  />

                  <p className="mt-1 text-[11px] text-gray-400">
                    Select today or a future date.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="preferredTime"
                    className="mb-2 block text-sm font-semibold text-[#394334]"
                  >
                    Preferred Time
                  </label>

                  <select
                    id="preferredTime"
                    name="preferredTime"
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-[#80C41C] focus:ring-2 focus:ring-[#E5F0DC]"
                  >
                    <option value="">Select time</option>
                    <option>9:00 AM - 11:00 AM</option>
                    <option>11:00 AM - 1:00 PM</option>
                    <option>2:00 PM - 4:00 PM</option>
                    <option>4:00 PM - 6:00 PM</option>
                    <option>6:00 PM - 8:00 PM</option>
                  </select>
                </div>
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                >
                  {errorMessage}
                </div>
              )}

              <div className="rounded-2xl border border-[#CFE5BD] bg-[#F0F8EA] p-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#80C41C] text-xl text-white">
                    âœ“
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-[#527D24]">
                      WhatsApp Booking
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-[#607A50]">
                      Your booking details will be saved securely and then
                      opened in WhatsApp so you can send the request directly
                      to iFLOW SYSTEMS.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-3 text-center">
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-full bg-gradient-to-r from-[#80C41C] to-[#69A91B] px-10 py-4 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving
                    ? "Saving Your Booking..."
                    : "Book Service via WhatsApp"}
                </button>

                <p className="mt-3 text-xs text-gray-500">
                  Our team will contact you to confirm your service request.
                </p>

                <p className="mt-1 text-[10px] text-gray-400">
                  iFLOW SYSTEMS â€¢ +91 78240 00011
                </p>
              </div>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
