"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Calendar, Phone, CheckCircle, Clock } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z
    .string()
    .min(10, "Phone number must be at least 10 digits")
    .regex(/^(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/, "Invalid phone number format"),
  email: z.string().email("Invalid email address").or(z.literal("")),
  service: z.enum(["heating", "cooling", "electrical", "plumbing", "emergency", "other"], {
    message: "Please select a service type",
  }),
  timeframe: z.enum(["morning", "afternoon", "evening", "any"], {
    message: "Please select a preferred timeframe",
  }),
  zip: z.string().min(5, "ZIP code must be at least 5 digits").max(10),
  message: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function QuoteForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      service: undefined,
      timeframe: "any",
      zip: "",
      message: "",
    },
  });

  const onSubmit = async (data: FormValues) => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsLoading(false);
    setIsSubmitted(true);
    reset();
  };

  if (isSubmitted) {
    return (
      <div className="mx-auto max-w-lg rounded-xl border border-brand-teal/20 bg-white p-8 text-center shadow-lg">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-teal/10 text-brand-teal">
          <CheckCircle className="h-10 w-10" />
        </div>
        <h3 className="mb-2 text-2xl font-bold text-brand-navy">
          Estimate Request Received!
        </h3>
        <p className="mb-6 text-slate-600">
          Thank you for choosing Pioneer. A service coordinator is reviewing your
          details now.
        </p>
        <div className="mx-auto inline-flex max-w-xs items-center gap-3 rounded-lg border border-slate-100 bg-slate-50 p-4 text-sm font-semibold text-slate-700">
          <Clock className="h-5 w-5 animate-pulse text-brand-amber" />
          <span>For emergencies, call us directly anytime.</span>
        </div>
        <button
          onClick={() => setIsSubmitted(false)}
          className="mt-8 text-xs font-bold text-slate-500 underline hover:text-brand-navy"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl rounded-xl border border-brand-warm-dark bg-white p-6 shadow-lg md:p-8">
      <div className="mb-6">
        <h3 className="mb-1.5 flex items-center gap-2 text-2xl font-bold text-brand-navy">
          <Calendar className="h-6 w-6 text-brand-ember" />
          Get a Free Estimate
        </h3>
        <p className="text-sm text-slate-500">
          Tell us what you need, and we&apos;ll contact you shortly to schedule
          an appointment.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label
              className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700"
              htmlFor="name"
            >
              Name <span className="text-brand-ember">*</span>
            </label>
            <input
              id="name"
              type="text"
              className={`w-full rounded border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-ember/50 ${
                errors.name ? "border-brand-ember" : "border-slate-200"
              }`}
              placeholder="Your Name"
              {...register("name")}
            />
            {errors.name && (
              <span className="mt-1 block text-xs font-medium text-brand-ember">
                {errors.name.message}
              </span>
            )}
          </div>

          <div>
            <label
              className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700"
              htmlFor="phone"
            >
              Phone Number <span className="text-brand-ember">*</span>
            </label>
            <input
              id="phone"
              type="tel"
              className={`w-full rounded border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-ember/50 ${
                errors.phone ? "border-brand-ember" : "border-slate-200"
              }`}
              placeholder="(615) 500-0000"
              {...register("phone")}
            />
            {errors.phone && (
              <span className="mt-1 block text-xs font-medium text-brand-ember">
                {errors.phone.message}
              </span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label
              className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700"
              htmlFor="email"
            >
              Email Address
            </label>
            <input
              id="email"
              type="email"
              className="w-full rounded border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-ember/50"
              placeholder="name@example.com"
              {...register("email")}
            />
            {errors.email && (
              <span className="mt-1 block text-xs font-medium text-brand-ember">
                {errors.email.message}
              </span>
            )}
          </div>

          <div>
            <label
              className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700"
              htmlFor="zip"
            >
              Service Area ZIP <span className="text-brand-ember">*</span>
            </label>
            <input
              id="zip"
              type="text"
              className={`w-full rounded border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-ember/50 ${
                errors.zip ? "border-brand-ember" : "border-slate-200"
              }`}
              placeholder="e.g. 37203"
              {...register("zip")}
            />
            {errors.zip && (
              <span className="mt-1 block text-xs font-medium text-brand-ember">
                {errors.zip.message}
              </span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label
              className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700"
              htmlFor="service"
            >
              Service Needed <span className="text-brand-ember">*</span>
            </label>
            <select
              id="service"
              className={`w-full rounded border bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-ember/50 ${
                errors.service ? "border-brand-ember" : "border-slate-200"
              }`}
              {...register("service")}
            >
              <option value="">Select a service...</option>
              <option value="heating">Heating / Furnace</option>
              <option value="cooling">Air Conditioning (AC)</option>
              <option value="electrical">Electrical Repair/Install</option>
              <option value="plumbing">Plumbing / Drain Service</option>
              <option value="emergency">Emergency (Immediate Dispatch)</option>
              <option value="other">Other Service</option>
            </select>
            {errors.service && (
              <span className="mt-1 block text-xs font-medium text-brand-ember">
                {errors.service.message}
              </span>
            )}
          </div>

          <div>
            <label
              className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700"
              htmlFor="timeframe"
            >
              Preferred Time
            </label>
            <select
              id="timeframe"
              className="w-full rounded border border-slate-200 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-ember/50"
              {...register("timeframe")}
            >
              <option value="any">Any Time / First Available</option>
              <option value="morning">Morning (8 AM - 12 PM)</option>
              <option value="afternoon">Afternoon (12 PM - 4 PM)</option>
              <option value="evening">Evening (4 PM - 8 PM)</option>
            </select>
          </div>
        </div>

        <div>
          <label
            className="mb-1 block text-xs font-bold uppercase tracking-wider text-slate-700"
            htmlFor="message"
          >
            Describe Your Problem (Optional)
          </label>
          <textarea
            id="message"
            rows={3}
            className="w-full rounded border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-ember/50"
            placeholder="Tell us about strange noises, leaks, or other details..."
            {...register("message")}
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="flex w-full items-center justify-center rounded bg-brand-ember py-3.5 font-bold text-white shadow transition-all hover:bg-brand-ember-light focus:outline-none focus:ring-2 focus:ring-brand-ember/50 disabled:bg-slate-300 disabled:shadow-none"
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
              Scheduling...
            </span>
          ) : (
            "Request Free Estimate"
          )}
        </button>

        <div className="flex flex-col items-center gap-3 border-t border-slate-100 pt-4 text-center md:flex-row md:justify-between md:text-left">
          <div className="text-xs text-slate-500">
            Emergency? Skip the form and dial direct.
          </div>
          <Link
            href="tel:6155026964"
            className="flex items-center gap-1.5 text-sm font-bold text-brand-ember hover:text-brand-ember-light"
          >
            <Phone className="h-4 w-4" />
            (615) 502-6964
          </Link>
        </div>
      </form>
    </div>
  );
}
