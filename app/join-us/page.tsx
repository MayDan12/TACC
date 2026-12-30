"use client";

import type React from "react";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  Building2,
  CheckCircle2,
  ChevronDown,
  Church,
  Clock,
  Heart,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  User,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type MemberFormData = {
  fullname: string;
  email: string;
  phonenumber: string;
  address: string;
  city: string;
  province: string;
  postalCode: string;
};

type SubmissionStatus =
  | { type: "idle" }
  | { type: "success"; message: string }
  | { type: "error"; message: string };

const initialFormData: MemberFormData = {
  fullname: "",
  email: "",
  phonenumber: "",
  address: "",
  city: "",
  province: "",
  postalCode: "",
};

const CANADIAN_PROVINCES = [
  "Alberta",
  "British Columbia",
  "Manitoba",
  "New Brunswick",
  "Newfoundland and Labrador",
  "Northwest Territories",
  "Nova Scotia",
  "Nunavut",
  "Ontario",
  "Prince Edward Island",
  "Quebec",
  "Saskatchewan",
  "Yukon",
] as const;

const highlights = [
  {
    icon: Users,
    title: "A Welcoming Family",
    description:
      "Connect with believers across Canada who walk together in love, fellowship, and mutual support.",
  },
  {
    icon: Church,
    title: "Rooted in Scripture",
    description:
      "Grow in your faith through vibrant Sunday worship, weekly prayer meetings, and Bible study.",
  },
  {
    icon: Heart,
    title: "Serve & Belong",
    description:
      "Discover ways to use your gifts in ministry, outreach, and building up the Body of Christ.",
  },
];

export default function JoinUsPage() {
  const [formData, setFormData] = useState<MemberFormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<SubmissionStatus>({ type: "idle" });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status.type !== "idle") {
      setStatus({ type: "idle" });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus({ type: "idle" });

    const payload = {
      "Full Name": formData.fullname.trim(),
      Email: formData.email.trim(),
      "Phone Number": formData.phonenumber.trim(),
      Address: formData.address.trim(),
      City: formData.city.trim(),
      Province: formData.province.trim(),
      "Postal Code": formData.postalCode.trim().toUpperCase(),
    };

    if (
      !payload["Full Name"] ||
      !payload["Email"] ||
      !payload["Phone Number"] ||
      !payload["Address"] ||
      !payload["City"] ||
      !payload["Province"] ||
      !payload["Postal Code"]
    ) {
      setStatus({
        type: "error",
        message: "Please fill in all required fields before submitting.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/members", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok || !result?.success) {
        throw new Error(
          result?.message ||
            "Unable to submit your information. Please try again.",
        );
      }

      setStatus({
        type: "success",
        message:
          result.message ||
          "Thank you for joining us! Your information has been submitted successfully.",
      });

      setFormData(initialFormData);
    } catch (error: unknown) {
      const message =
        error instanceof Error
          ? error.message
          : "Unable to submit your information. Please try again.";

      setStatus({ type: "error", message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-linear-to-b from-background to-muted/30">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-linear-to-br from-primary via-primary to-primary/90 text-primary-foreground">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.14),transparent_55%)]"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div className="flex flex-col gap-3 max-w-2xl">
              <Badge className="w-fit bg-white/15 text-white border-white/20 hover:bg-white/20">
                Join Us
              </Badge>
              <h1 className="text-3xl md:text-5xl font-serif font-bold tracking-tight text-white">
                Become Part of Our Church Family
              </h1>
              <p className="text-primary-foreground/85 text-base md:text-lg leading-relaxed">
                We are glad you are here. Share your details below so our
                pastoral and welcome team can connect with you and help you get
                settled at The Apostolic Church Lawna Canada.
              </p>
            </div>

            <Button
              asChild
              variant="outline"
              className="bg-white/10 text-white border-white/20 hover:bg-white/20 hover:text-white"
            >
              <Link href="/">
                <ArrowLeft className="w-4 h-4" />
                Back Home
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Welcome & Church Info */}
          <motion.div
            className="lg:col-span-5 space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-3">
                Growing Together in Faith &amp; Love
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Whether you are new to the area, visiting for the first time, or
                ready to make TACC your spiritual home, we would love to walk
                with you.
              </p>
            </div>

            <div className="space-y-3">
              {highlights.map((item) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 rounded-2xl border border-border/60 bg-card p-4 shadow-xs"
                  >
                    <div className="shrink-0 flex items-center justify-center h-10 w-10 rounded-xl bg-primary/10 text-primary">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-serif font-bold text-foreground mb-1">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="rounded-2xl bg-linear-to-br from-primary/5 to-primary/10 border border-primary/20 p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-primary/15 text-primary">
                  <Clock className="w-5 h-5" />
                </div>
                <h3 className="font-serif font-bold text-lg text-foreground">
                  Worship With Us
                </h3>
              </div>

              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex justify-between">
                  <span className="font-medium text-foreground">
                    Sunday Worship
                  </span>
                  <span>10:00 AM</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-foreground">
                    Prayer Meeting
                  </span>
                  <span>Thursdays, 7:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-foreground">
                    Bible Study
                  </span>
                  <span>Fridays, 7:00 PM</span>
                </div>
              </div>

              <div className="pt-3 border-t border-primary/15 flex items-start gap-2.5 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>4544 Dufferin St, North York, ON M3H 5X2 (Room 201)</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Membership Registration Form */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="rounded-2xl border-border/60 shadow-lg">
              <CardHeader className="border-b">
                <CardTitle className="font-serif text-2xl">
                  Member Registration Form
                </CardTitle>
                <CardDescription>
                  Fill out your contact details below and we will welcome you
                  into our fellowship.
                </CardDescription>
              </CardHeader>

              <CardContent className="pt-2">
                {status.type === "success" && (
                  <div
                    role="status"
                    className="mb-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900"
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div className="text-sm">
                      <p className="font-semibold">Registration Received</p>
                      <p className="text-emerald-800 mt-0.5">
                        {status.message}
                      </p>
                    </div>
                  </div>
                )}

                {status.type === "error" && (
                  <div
                    role="alert"
                    className="mb-6 flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-destructive"
                  >
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    <div className="text-sm">
                      <p className="font-semibold">Submission Error</p>
                      <p className="mt-0.5">{status.message}</p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label
                      htmlFor="fullname"
                      className="block text-sm font-semibold mb-2 text-foreground"
                    >
                      Full Name <span className="text-destructive">*</span>
                    </label>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        type="text"
                        id="fullname"
                        name="fullname"
                        autoComplete="name"
                        value={formData.fullname}
                        onChange={handleChange}
                        disabled={isSubmitting}
                        required
                        placeholder="Enter your full name"
                        className="w-full pl-10 pr-4 py-3 border border-border rounded-xl bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all disabled:opacity-60"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-semibold mb-2 text-foreground"
                      >
                        Email Address{" "}
                        <span className="text-destructive">*</span>
                      </label>
                      <div className="relative">
                        <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                          type="email"
                          id="email"
                          name="email"
                          autoComplete="email"
                          value={formData.email}
                          onChange={handleChange}
                          disabled={isSubmitting}
                          required
                          placeholder="you@example.com"
                          className="w-full pl-10 pr-4 py-3 border border-border rounded-xl bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all disabled:opacity-60"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="phonenumber"
                        className="block text-sm font-semibold mb-2 text-foreground"
                      >
                        Phone Number <span className="text-destructive">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                          type="tel"
                          id="phonenumber"
                          name="phonenumber"
                          autoComplete="tel"
                          value={formData.phonenumber}
                          onChange={handleChange}
                          disabled={isSubmitting}
                          required
                          placeholder="(647) 555-0123"
                          className="w-full pl-10 pr-4 py-3 border border-border rounded-xl bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all disabled:opacity-60"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="address"
                      className="block text-sm font-semibold mb-2 text-foreground"
                    >
                      Street Address{" "}
                      <span className="text-destructive">*</span>
                    </label>
                    <div className="relative">
                      <MapPin className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        type="text"
                        id="address"
                        name="address"
                        autoComplete="street-address"
                        value={formData.address}
                        onChange={handleChange}
                        disabled={isSubmitting}
                        required
                        placeholder="123 Main St, Apt 4B"
                        className="w-full pl-10 pr-4 py-3 border border-border rounded-xl bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all disabled:opacity-60"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    <div>
                      <label
                        htmlFor="city"
                        className="block text-sm font-semibold mb-2 text-foreground"
                      >
                        City <span className="text-destructive">*</span>
                      </label>
                      <div className="relative">
                        <Building2 className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                          type="text"
                          id="city"
                          name="city"
                          autoComplete="address-level2"
                          value={formData.city}
                          onChange={handleChange}
                          disabled={isSubmitting}
                          required
                          placeholder="North York"
                          className="w-full pl-10 pr-4 py-3 border border-border rounded-xl bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all disabled:opacity-60"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="province"
                        className="block text-sm font-semibold mb-2 text-foreground"
                      >
                        Province <span className="text-destructive">*</span>
                      </label>
                      <div className="relative">
                        <select
                          id="province"
                          name="province"
                          autoComplete="address-level1"
                          value={formData.province}
                          onChange={handleChange}
                          disabled={isSubmitting}
                          required
                          className="w-full appearance-none pl-4 pr-9 py-3 border border-border rounded-xl bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all disabled:opacity-60"
                        >
                          <option value="" disabled>
                            Select province
                          </option>
                          {CANADIAN_PROVINCES.map((prov) => (
                            <option key={prov} value={prov}>
                              {prov}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="postalCode"
                        className="block text-sm font-semibold mb-2 text-foreground"
                      >
                        Postal Code <span className="text-destructive">*</span>
                      </label>
                      <input
                        type="text"
                        id="postalCode"
                        name="postalCode"
                        autoComplete="postal-code"
                        value={formData.postalCode}
                        onChange={handleChange}
                        disabled={isSubmitting}
                        required
                        placeholder="M3H 5X2"
                        className="w-full px-4 py-3 border border-border rounded-xl bg-background text-foreground placeholder:text-muted-foreground uppercase focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all disabled:opacity-60"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full px-8 py-4 bg-linear-to-r from-primary to-primary/90 text-primary-foreground font-semibold rounded-xl hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Submit Registration
                      </>
                    )}
                  </button>

                  <p className="text-xs text-center text-muted-foreground">
                    Your information is kept confidential and used only by The
                    Apostolic Church Lawna Canada to stay connected with you.
                  </p>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
