export interface Review {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  text: string;
  category: "heating" | "cooling" | "electrical" | "plumbing";
  snippet: string;
  sourceNote: string;
}

export const reviews: Review[] = [
  {
    id: "r1",
    author: "Douglas M.",
    location: "Nashville, TN",
    rating: 5,
    date: "June 2026",
    text: "Pioneer's technician took the time to explain exactly why our AC compressor stopped working. He didn't use jargon, showed me the readings on his monitor, and walked me through repair vs. replace options. Very professional and no hidden fees. Excellent communication!",
    snippet: "Technician took the time to explain exactly why our AC compressor stopped working.",
    category: "cooling",
    sourceNote: "Sample review copy pending client-approved testimonial import",
  },
  {
    id: "r2",
    author: "Sarah L.",
    location: "Brentwood, TN",
    rating: 5,
    date: "May 2026",
    text: "We had a plumbing emergency late Sunday night when our water heater split. Pioneer dispatched a tech within 45 minutes. He shut off the water, explained our options, and returned first thing Monday morning to install a new tankless system. The pricing was transparent and fair.",
    snippet: "We had a plumbing emergency late Sunday. Pioneer dispatched a tech within 45 minutes.",
    category: "plumbing",
    sourceNote: "Sample review copy pending client-approved testimonial import",
  },
  {
    id: "r3",
    author: "Robert T.",
    location: "Franklin, TN",
    rating: 5,
    date: "April 2026",
    text: "Pioneer updated our electrical panel and installed some recessed lighting. The technician was extremely neat, explained what was required to bring our older house up to code, and gave us a flat-rate price upfront. Highly recommended for electrical work.",
    snippet: "Updated our electrical panel. Upfront flat-rate pricing. Highly recommended.",
    category: "electrical",
    sourceNote: "Sample review copy pending client-approved testimonial import",
  },
  {
    id: "r4",
    author: "Amanda K.",
    location: "Hendersonville, TN",
    rating: 5,
    date: "January 2026",
    text: "Our furnace went out on one of the coldest nights of the year. The Pioneer team responded immediately. The technician was friendly, wore shoe covers, diagnosed a bad igniter, and had it replaced in 30 minutes. The explanation of the issue was crystal clear.",
    snippet: "Our furnace went out on a cold night. Responded immediately. Crystal clear explanations.",
    category: "heating",
    sourceNote: "Sample review copy pending client-approved testimonial import",
  },
  {
    id: "r5",
    author: "Marcus V.",
    location: "Mount Juliet, TN",
    rating: 5,
    date: "June 2026",
    text: "I called Pioneer for an AC tune-up. They arrived right on time, did a thorough check, and cleaned the units. The tech gave a clear explanation of how the system is performing. No high-pressure sales pitch. Just honest work and great service.",
    snippet: "AC tune-up. Tech gave a clear explanation of how the system is performing.",
    category: "cooling",
    sourceNote: "Sample review copy pending client-approved testimonial import",
  },
  {
    id: "r6",
    author: "Linda J.",
    location: "Nashville, TN",
    rating: 5,
    date: "March 2026",
    text: "Very impressed with the level of communication. Received a text when the technician was on the way with a photo and bio. He resolved a persistent leak in our main supply line and explained how to prevent it in the future. Outstanding service.",
    snippet: "Very impressed with the level of communication. Resolved a persistent leak in our line.",
    category: "plumbing",
    sourceNote: "Sample review copy pending client-approved testimonial import",
  },
];
