
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type ApprovedReview = {
  id: string;
  customer_name: string;
  rating: number;
  review: string;
  created_at: string | null;
};

export default function About() {
  const supabase = useMemo(() => createClient(), []);
  const [rating, setRating] = useState(0);
  const [name, setName] = useState("");
  const [review, setReview] = useState("");
  const [message, setMessage] = useState("");
  const [showConfetti, setShowConfetti] = useState(false);
  const [approvedReviews, setApprovedReviews] = useState<ApprovedReview[]>([]);
  useEffect(() => {
    const loadApprovedReviews = async () => {
      const { data, error } = await supabase.from("reviews").select("id, customer_name, rating, review, created_at").eq("status", "Approved").order("created_at", { ascending: false });
      if (error) { console.error("Loading reviews failed:", error); return; }
      setApprovedReviews((data ?? []) as ApprovedReview[]);
    };
    loadApprovedReviews();
  }, [supabase]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setShowConfetti(false);

    if (rating === 0) {
      setMessage("â­ Please select a star rating before submitting.");
      return;
    }

    if (!name.trim() || !review.trim()) {
      setMessage("ðŸ’š Please enter your name and review.");
      return;
    }

    const responses: Record<number, string> = {
      1: "ðŸ¥º We're sorry! Your feedback matters to us. We'll work harder to make things better. ðŸ’š",
      2: "ðŸŒ± Thank you for your feedback! We'll keep growing and improving to serve you better. âœ¨",
      3: "ðŸ˜Š Thank you for sharing your experience! We hope to make your next visit even better. ðŸ’š",
      4: "ðŸ’š Thank you for choosing iFLOW Systems! We're happy you had a good experience. Keep visiting us! ðŸ¥°",
      5: "ðŸŽ‰ You made our day! Thank you for trusting iFLOW Systems. We're delighted to give you our best. You're amazing! ðŸ’–",
    };

    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          rating,
          review: review.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        console.error("Review submission error:", result.message);
        setMessage("We couldn't submit your review right now. Please try again.");
        return;
      }
    } catch (error) {
      console.error("Review submission error:", error);
      setMessage("We couldn't submit your review right now. Please try again.");
      return;
    }

    setMessage(responses[rating]);

    if (rating === 5) {
      setShowConfetti(true);
      window.setTimeout(() => {
        setShowConfetti(false);
      }, 4000);
    }
  }

  return (
    <main>
      {/* 5-STAR CONFETTI CELEBRATION */}
      {showConfetti && (
        <div className="pointer-events-none fixed inset-0 z-[100] overflow-hidden">
          {Array.from({ length: 65 }).map((_, i) => (
            <span
              key={i}
              className="confetti-piece"
              style={{
                left: `${(i * 37) % 100}%`,
                animationDelay: `${(i % 12) * 0.12}s`,
                animationDuration: `${2.5 + (i % 5) * 0.3}s`,
                backgroundColor: [
                  "#80C41C",
                  "#FFD700",
                  "#FF69B4",
                  "#A78BFA",
                  "#FFFFFF",
                  "#FF8C42",
                ][i % 6],
                transform: `rotate(${i * 25}deg)`,
              }}
            />
          ))}

          <div className="absolute left-1/2 top-20 -translate-x-1/2 animate-bounce whitespace-nowrap text-4xl sm:text-5xl">
            ðŸŽ‰ ðŸŽŠ ðŸ¥³
          </div>
        </div>
      )}

      {/* ABOUT SECTION */}
      <section className="bg-white px-6 py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

          {/* Image */}
          <div className="relative overflow-hidden rounded-3xl">
            <Image
              src="/hero-bg.png"
              alt="Professional laptop repair service at iFlow Systems"
              width={900}
              height={650}
              className="h-[420px] w-full object-cover object-right"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-green-950/10 to-transparent" />
          </div>

          {/* Content */}
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-600">
              ABOUT IFLOW SYSTEMS
            </p>

            <h1 className="mt-3 text-3xl font-extrabold leading-tight text-gray-800 sm:text-4xl">
              Trusted Laptop Repair Experts in Chennai
            </h1>

            <p className="mt-5 leading-7 text-gray-600">
              iFlow Systems provides professional laptop repair and service
              solutions for customers across Chennai. With experienced
              technicians and workshop-based repairs, we handle hardware,
              software and performance-related laptop issues.
            </p>

            <p className="mt-4 leading-7 text-gray-600">
              From screen and battery replacement to chip-level motherboard
              repair, data recovery, software support and laptop upgrades, our
              team focuses on accurate diagnosis and reliable repair solutions.
            </p>

            {/* Points */}
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {[
                "14+ Years of Expertise",
                "20,000+ Laptops Repaired",
                "Free Diagnosis",
                "30-Day Service Warranty",
                "Free Pickup & Drop",
                "All Major Brands",
              ].map((point) => (
                <div key={point} className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-100 font-bold text-green-700">
                    âœ“
                  </span>

                  <span className="font-semibold text-gray-800">
                    {point}
                  </span>
                </div>
              ))}
            </div>

            {/* Button */}
            <div className="mt-8">
              <Link
                href="/book-service"
                className="inline-flex rounded-full bg-green-600 px-7 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-green-700"
              >
                Book a Service
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CUSTOMER REVIEWS SECTION */}
      <section className="bg-gray-50 px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">

          {/* Heading */}
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-600">
              CUSTOMER FEEDBACK
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-gray-800 sm:text-4xl">
              Customer Reviews ðŸ’š
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              Your experience matters to us. Share your feedback and help us
              serve you better. âœ¨
            </p>
          </div>

          {/* Review Form */}
          <div className="mx-auto mt-12 max-w-3xl rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-10">

            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-800">
                Write a Review âœï¸
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                We would love to hear about your experience with iFLOW Systems.
                ðŸ¥°
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">

              {/* Star Rating */}
              <div>
                <label className="block text-sm font-semibold text-gray-800">
                  Rate Your Experience â­
                </label>

                <div className="mt-3 flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => {
                        setRating(star);
                        setMessage("");
                        setShowConfetti(false);
                      }}
                      aria-label={`Rate ${star} out of 5 stars`}
                      aria-pressed={rating === star}
                      className="rounded-md text-3xl transition hover:scale-110 focus:outline-none focus:ring-2 focus:ring-green-400"
                    >
                      <span
                        className={
                          star <= rating
                            ? "text-amber-400"
                            : "text-gray-300"
                        }
                      >
                        â˜…
                      </span>
                    </button>
                  ))}

                  <span className="ml-2 text-sm font-medium text-gray-500">
                    {rating}/5
                  </span>
                </div>
              </div>

              {/* Customer Name */}
              <div>
                <label
                  htmlFor="customer-name"
                  className="mb-2 block text-sm font-semibold text-gray-800"
                >
                  Your Name
                </label>

                <input
                  id="customer-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  maxLength={80}
                  required
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-green-500 focus:ring-2 focus:ring-green-100"
                />
              </div>

              {/* Review */}
              <div>
                <label
                  htmlFor="customer-review"
                  className="mb-2 block text-sm font-semibold text-gray-800"
                >
                  Your Review
                </label>

                <textarea
                  id="customer-review"
                  value={review}
                  onChange={(e) => setReview(e.target.value)}
                  placeholder="Share your experience with iFLOW Systems..."
                  rows={5}
                  maxLength={1000}
                  required
                  className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-green-500 focus:ring-2 focus:ring-green-100"
                />

                <p className="mt-2 text-right text-xs text-gray-400">
                  {review.length}/1000 characters
                </p>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full rounded-full bg-green-600 px-8 py-4 text-sm font-bold text-white shadow-md transition hover:bg-green-700"
              >
                Submit Review ðŸ’š
              </button>

              {/* Personalised Response */}
              {message && (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-2xl border border-green-200 bg-green-50 px-5 py-5 text-center"
                >
                  <p className="mb-2 font-bold text-green-800">
                    {rating > 0 && rating <= 5 && name.trim() && review.trim()
                      ? `Thank you, ${name.trim()}! ðŸ¥°`
                      : "Just a little reminder ðŸ’š"}
                  </p>

                  <p className="text-sm leading-6 text-green-800">
                    {message}
                  </p>
                </div>
              )}

            </form>
          </div>

          {/* Customer Reviews Display Area */}
          <section className="mx-auto mt-16 max-w-5xl">
            <div className="mb-10 text-center">
              <span className="inline-block rounded-full bg-[#F0F8E9] px-4 py-2 text-sm font-semibold text-[#57951C]">
                Customer Experiences
              </span>

              <h3 className="mt-4 text-3xl font-extrabold tracking-tight text-[#26382B] sm:text-4xl">
                What Our Customers Say
              </h3>

              <p className="mx-auto mt-3 max-w-xl text-base leading-7 text-gray-500">
                Real experiences from customers who trusted iFLOW Systems with their devices.
              </p>
            </div>

            {approvedReviews.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {approvedReviews.map((item) => (
                  <article
                    key={item.id}
                    className="group relative overflow-hidden rounded-3xl border border-[#E5EEDC] bg-white p-7 shadow-[0_8px_30px_rgba(40,92,53,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(40,92,53,0.12)]"
                  >
                    <div className="absolute right-5 top-5 text-5xl font-serif text-[#EAF4E2]">
                      &#8220;
                    </div>

                    <div className="flex items-center gap-1 text-[#F5B800]">
                      {Array.from({ length: 5 }, (_, index) => (
                        <span key={index} className="text-xl">
                          {index < Number(item.rating) ? String.fromCharCode(9733) : String.fromCharCode(9734)}
                        </span>
                      ))}
                    </div>

                    <p className="mt-5 min-h-[100px] text-base leading-8 text-[#536153]">
                      {item.review}
                    </p>

                    <div className="mt-6 flex items-center gap-3 border-t border-[#EEF2EA] pt-5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#8BCF43] to-[#4E941B] text-lg font-bold text-white shadow-sm">
                        {(item.customer_name || "C").trim().charAt(0).toUpperCase()}
                      </div>

                      <div>
                        <p className="font-bold text-[#26382B]">
                          {item.customer_name}
                        </p>
                        <p className="mt-1 text-xs font-medium text-[#78A956]">
                          Verified Customer Review
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-3xl border border-dashed border-[#CFE3C0] bg-[#F8FBF5] px-6 py-12 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF5E2] text-3xl text-[#6DAA35]">
                  &#9733;
                </div>

                <p className="mt-5 text-lg font-bold text-[#344B30]">
                  Your feedback makes us better!
                </p>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Be the first to share your experience with iFLOW Systems.
                </p>
              </div>
            )}
          </section>

        </div>
      </section>
    </main>
  );
}
