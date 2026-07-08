"use client";

import { useState } from "react";
import { reviews } from "@/lib/reviews-data";
import { Star, ChevronLeft, ChevronRight, Quote, CheckCircle } from "lucide-react";

export default function ReviewsSlider() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredReviews = activeCategory === "all"
    ? reviews
    : reviews.filter((r) => r.category === activeCategory);

  // Reset index if category changes and index is out of bounds
  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setCurrentIndex(0);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredReviews.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredReviews.length) % filteredReviews.length);
  };

  const currentReview = filteredReviews[currentIndex];

  const categories = [
    { label: "All Reviews", value: "all" },
    { label: "AC / Cooling", value: "cooling" },
    { label: "Heating", value: "heating" },
    { label: "Plumbing", value: "plumbing" },
    { label: "Electrical", value: "electrical" },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto px-4">
      {/* Category Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => handleCategoryChange(cat.value)}
            className={`px-4 py-2 rounded text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
              activeCategory === cat.value
                ? "bg-brand-navy text-white shadow-md"
                : "bg-white text-brand-navy border border-slate-200 hover:border-slate-300 hover:bg-slate-50"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Review Card Slider */}
      {filteredReviews.length > 0 ? (
        <div className="relative bg-white border border-brand-warm-dark rounded-2xl shadow-lg p-6 md:p-10 min-h-[300px] flex flex-col justify-between transition-all duration-300">
          {/* Quote Icon */}
          <div className="absolute top-6 right-8 text-slate-100 hidden md:block">
            <Quote className="w-16 h-16 transform rotate-180" />
          </div>

          <div className="space-y-6">
            {/* Header: Rating & Date */}
            <div className="flex justify-between items-center">
              <div className="flex gap-1 text-brand-gold">
                {[...Array(currentReview.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                {currentReview.date}
              </span>
            </div>

            {/* Content text */}
            <p className="text-base md:text-lg text-slate-700 italic leading-relaxed font-medium">
              &ldquo;{currentReview.text}&rdquo;
            </p>

            {/* Highlighted core phrase */}
            <div className="flex items-center gap-1.5 text-brand-teal text-xs font-bold uppercase tracking-wider">
              <CheckCircle className="w-4 h-4 text-brand-teal" />
              <span>Highlight: {currentReview.snippet}</span>
            </div>
          </div>

          {/* Review Author */}
          <div className="flex items-center justify-between border-t border-slate-100 pt-6 mt-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brand-navy-light text-white font-bold text-sm flex items-center justify-center shadow-sm">
                {currentReview.author.charAt(0)}
              </div>
              <div>
                <h4 className="font-sans font-bold text-brand-navy text-sm md:text-base leading-none mb-1">
                  {currentReview.author}
                </h4>
                <p className="text-xs text-slate-500">{currentReview.location}</p>
              </div>
            </div>

            {/* Slider Navigation */}
            <div className="flex items-center gap-2">
              <button
                onClick={prevSlide}
                className="w-10 h-10 rounded bg-slate-50 border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-600 transition-colors"
                aria-label="Previous Review"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="text-xs font-bold text-slate-400 px-1 select-none">
                {currentIndex + 1} / {filteredReviews.length}
              </span>
              <button
                onClick={nextSlide}
                className="w-10 h-10 rounded bg-slate-50 border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-600 transition-colors"
                aria-label="Next Review"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-10 text-slate-400">
          No reviews found in this category.
        </div>
      )}
    </div>
  );
}
