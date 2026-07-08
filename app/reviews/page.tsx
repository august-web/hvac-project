"use client";

import { useState } from "react";
import Link from "next/link";
import { reviews } from "@/lib/reviews-data";
import { Star, ChevronLeft, ChevronRight, Phone, MessageSquare } from "lucide-react";

export default function ReviewsPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const reviewsPerPage = 4;

  const filteredReviews = activeCategory === "all"
    ? reviews
    : reviews.filter((r) => r.category === activeCategory);

  // Pagination calculations
  const totalReviews = filteredReviews.length;
  const totalPages = Math.ceil(totalReviews / reviewsPerPage);
  const indexOfLastReview = currentPage * reviewsPerPage;
  const indexOfFirstReview = indexOfLastReview - reviewsPerPage;
  const currentReviews = filteredReviews.slice(indexOfFirstReview, indexOfLastReview);

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setCurrentPage(1);
  };

  const handlePageChange = (pageNumber: number) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
      // Scroll to reviews header on page change
      const el = document.getElementById("reviews-feed");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const categories = [
    { label: "All Reviews", value: "all" },
    { label: "AC / Cooling", value: "cooling" },
    { label: "Heating", value: "heating" },
    { label: "Plumbing", value: "plumbing" },
    { label: "Electrical", value: "electrical" },
  ];

  // Schema.org Structured Data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Pioneer Heating, Cooling, Electrical & Plumbing",
    "image": "https://callpioneer.com/images/logo.png",
    "telephone": "+16155026964",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Nashville",
      "addressRegion": "TN",
      "postalCode": "37203",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "36.1627",
      "longitude": "-86.7816"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "6207",
      "bestRating": "5",
      "worstRating": "1"
    }
  };

  return (
    <div className="flex flex-col gap-16 py-12 md:py-16">
      {/* Inject Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. HEADER SECTION */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center max-w-4xl space-y-6">
        <span className="text-xs font-bold text-brand-gold uppercase tracking-widest bg-brand-gold/10 px-3.5 py-1.5 rounded-full border border-brand-gold/20">
          Customer Stories
        </span>
        <h1 className="text-3xl md:text-5xl font-black text-brand-navy leading-tight">
          Pioneer Customer Reviews
        </h1>
        <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
          Pioneer&apos;s Google profile reports a 4.9 average rating from 6,207+
          reviews. The sample review cards below show the tone and layout for
          client-approved testimonials before real review text is imported.
        </p>

        {/* Global Aggregate Rating Box */}
        <div className="inline-flex items-center gap-4 bg-white border border-brand-warm-dark rounded-2xl p-6 shadow-sm">
          <div className="text-left">
            <div className="text-3xl font-black text-brand-navy leading-none mb-1">
              4.9★
            </div>
            <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
              Average Rating
            </div>
          </div>
          <div className="h-10 w-px bg-slate-200"></div>
          <div className="text-left">
            <div className="text-3xl font-black text-brand-navy leading-none mb-1 font-mono">
              6,207+
            </div>
            <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
              Google-Verified Reviews
            </div>
          </div>
        </div>
      </section>

      {/* 2. REVIEWS FEED */}
      <section className="max-w-4xl mx-auto px-4 w-full scroll-mt-24" id="reviews-feed">
        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => handleCategoryChange(cat.value)}
              className={`px-4 py-2.5 rounded text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                activeCategory === cat.value
                  ? "bg-brand-navy text-white shadow-md"
                  : "bg-white text-brand-navy border border-slate-200 hover:border-slate-350 hover:bg-slate-50"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid of Reviews */}
        <div className="space-y-6">
          {currentReviews.map((review) => (
            <div
              key={review.id}
              className="bg-white border border-brand-warm-dark rounded-xl shadow-sm p-6 md:p-8 space-y-4 hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-100 font-bold text-brand-navy text-sm flex items-center justify-center border border-slate-200">
                    {review.author.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-sans font-bold text-brand-navy text-sm md:text-base leading-none mb-1">
                      {review.author}
                    </h3>
                    <p className="text-xs text-slate-450">{review.location}</p>
                  </div>
                </div>
                <div className="flex flex-col sm:items-end gap-1">
                  <div className="flex gap-0.5 text-brand-gold">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest font-mono">
                    {review.date}
                  </span>
                </div>
              </div>

              <p className="text-sm md:text-base text-slate-600 leading-relaxed italic">
                &ldquo;{review.text}&rdquo;
              </p>

              <div className="flex items-center gap-2 border-t border-slate-50 pt-4 text-[10px] font-extrabold uppercase tracking-wider text-brand-teal">
                <span className="bg-brand-teal/5 border border-brand-teal/10 px-2 py-0.5 rounded">
                  {review.category}
                </span>
                <span>{review.sourceNote}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-4 mt-12 border-t border-slate-200 pt-6">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="w-10 h-10 rounded bg-white border border-slate-200 hover:bg-slate-50 flex items-center justify-center text-slate-600 transition-colors disabled:opacity-40 disabled:hover:bg-white"
              aria-label="Previous Page"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs font-bold text-slate-500">
              Page <strong className="text-brand-navy">{currentPage}</strong> of {totalPages}
            </span>
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="w-10 h-10 rounded bg-white border border-slate-200 hover:bg-slate-50 flex items-center justify-center text-slate-600 transition-colors disabled:opacity-40 disabled:hover:bg-white"
              aria-label="Next Page"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </section>

      {/* 3. CTA BLOCK */}
      <section className="bg-brand-navy text-white py-16 text-center border-t border-slate-900">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <h2 className="font-serif text-2xl md:text-3xl font-extrabold text-white">
            Experience our transparent service firsthand
          </h2>
          <p className="text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
            Need diagnostic inspection, repairs, or high-efficiency system quotes? Speak to our customer coordinators today.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link
              href="tel:6155026964"
              className="bg-brand-red text-white font-extrabold text-xs py-3.5 px-6 rounded uppercase tracking-wider hover:bg-brand-red-dark transition-all flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-white animate-pulse" />
              <span>Call (615) 502-6964</span>
            </Link>
            <Link
              href="/contact"
              className="bg-brand-amber text-white font-bold text-xs py-3.5 px-6 rounded uppercase tracking-wider hover:bg-brand-amber-dark transition-all flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Request Consultation</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
