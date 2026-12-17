import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  Search,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Tag,
  FileQuestion,
  Cpu,
  FlaskConical,
  Gauge,
  Microscope,
  Flame,
  Sparkles,
  Thermometer,
  ChevronDown,
  MapPin,
  Clock,
  Smartphone,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { cachedPublicRead, PUBLIC_LISTINGS_TAG, PUBLIC_REQUIREMENTS_TAG } from "@/lib/public-cache";
import { formatPrice, formatRelativeTime } from "@/lib/formatters";
import { getOptimizedImageUrl, IMAGE_PRESETS } from "@/lib/images";
import SaveListingButton from "@/components/listings/SaveListingButton";
import { toJsonLd } from "@/lib/json-ld";
import { REQUEST_EQUIPMENT_LABEL, SELL_EQUIPMENT_LABEL, SHORT_REQUEST_EQUIPMENT_LABEL } from "@/lib/marketplace-copy";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: {
    absolute: "Labmatrix Marketplace | Certified Pre-Owned Analytical Instruments & Spares",
  },
  description:
    "India's dedicated B2B marketplace to buy and sell certified refurbished & pre-owned analytical equipment: HPLC, GC-MS, UV-Vis, AAS, ICP-OES, and spare parts with verified technical inspection.",
  keywords: [
    "refurbished analytical instruments India",
    "refurbished HPLC machines",
    "refurbished GC-MS systems",
    "refurbished AAS spectrometer",
    "refurbished ICP-OES India",
    "refurbished laboratory equipment Delhi NCR",
    "pre-owned analytical instruments marketplace",
    "refurbished Waters Agilent Shimadzu PerkinElmer",
    "buy used pharma instruments",
    "refurbished lab instruments with warranty",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Labmatrix Marketplace | Certified Pre-Owned Analytical Instruments & Spares",
    description:
      "India's dedicated B2B equipment marketplace to buy and sell verified refurbished & pre-owned analytical machinery and spare parts across India.",
    url: "/",
    type: "website",
    locale: "en_IN",
    siteName: "Labmatrix Instrument India Pvt Ltd",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 200,
        alt: "Labmatrix Marketplace - Refurbished Analytical Laboratory Instruments",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Labmatrix Marketplace | Certified Pre-Owned Analytical Instruments",
    description:
      "Verified B2B marketplace to buy and sell refurbished analytical instruments and spare parts with technical inspection in India.",
    images: ["/logo.png"],
  },
};

export default async function Home() {
  let recentListings: Array<{
    id: string;
    title: string;
    category: string;
    minPrice: number | null;
    maxPrice: number | null;
    condition: string | null;
    location: string | null;
    photos: string[];
    createdAt: Date;
  }> = [];

  let recentRequests: Array<{
    id: string;
    title: string;
    description: string;
    category: string;
    partNumber: string | null;
    compatibleWith: string | null;
    createdAt: Date;
  }> = [];

  try {
    const fetchListings = () =>
      prisma.listing.findMany({
        where: {
          isApproved: true,
          status: "AVAILABLE",
        },
        orderBy: { createdAt: "desc" },
        take: 4,
        select: {
          id: true,
          title: true,
          category: true,
          minPrice: true,
          maxPrice: true,
          condition: true,
          location: true,
          photos: true,
          documents: true,
          createdAt: true,
        },
      });

    const listings = await cachedPublicRead(
      PUBLIC_LISTINGS_TAG,
      ["home-recent-listings"],
      fetchListings
    );
    recentListings = listings || [];
  } catch (error) {
    console.error("Error fetching home recent listings:", error);
  }

  try {
    const fetchRequests = () =>
      prisma.requirement.findMany({
        where: {
          isApproved: true,
          status: "OPEN",
        },
        orderBy: { createdAt: "desc" },
        take: 3,
        select: {
          id: true,
          title: true,
          description: true,
          category: true,
          partNumber: true,
          compatibleWith: true,
          createdAt: true,
        },
      });

    const requests = await cachedPublicRead(
      PUBLIC_REQUIREMENTS_TAG,
      ["home-recent-requests"],
      fetchRequests
    );
    recentRequests = requests || [];
  } catch (error) {
    console.error("Error fetching home recent requests:", error);
  }

  const categories = [
    { name: "HPLC & UHPLC", count: "Chromatography", icon: Gauge },
    { name: "GC & GC-MS", count: "Gas Systems", icon: FlaskConical },
    { name: "UV-Vis & FTIR", count: "Spectroscopy", icon: Microscope },
    { name: "AAS", count: "Atomic Absorption", icon: Flame },
    { name: "ICP-OES & ICP-MS", count: "Plasma Spectroscopy", icon: Sparkles },
    { name: "DSC-TGA & DMA", count: "Thermal Analysis", icon: Thermometer },
    { name: "Spare Parts & Modules", count: "Replacement Components", icon: Cpu },
    { name: "Dissolution Testers", count: "Pharma Testing", icon: Microscope },
  ];

  const faqs = [
    {
      question: "What types of analytical instruments and spare parts can I trade on Labmatrix?",
      answer:
        "Labmatrix specializes in certified refurbished, pre-owned, and new analytical equipment including HPLC, UHPLC, GC, GC-MS, ICP-OES, ICP-MS, AAS, UV-Vis, FTIR, DSC-TGA, and genuine replacement spare parts such as PPC modules, power supplies, deuterium lamps, and boards from manufacturers like PerkinElmer, Agilent, Waters, and Shimadzu.",
    },
    {
      question: "How does Labmatrix ensure equipment quality and refurbished verification?",
      answer:
        "Every refurbished and pre-owned listing submitted to Labmatrix undergoes technical verification before appearing publicly. We cross-verify specifications, serial numbers, module configurations, refurbishment status, and operational history. On-site or video technical inspections can be arranged prior to final transaction closing.",
    },
    {
      question: "Can I find hard-to-source or refurbished spare parts for older instruments?",
      answer:
        `Yes. In our dedicated Spare Parts hub, laboratories and service engineers can source tested working surplus, refurbished boards, replacement power supplies, and OEM modules. If you cannot find a specific part, choose "${REQUEST_EQUIPMENT_LABEL}" to ask suppliers for it.`,
    },
    {
      question: "How is buyer and seller confidentiality maintained?",
      answer:
        "To protect your laboratory from spam and unsolicited outreach, personal contact details (phone numbers and emails) remain completely confidential. Communications and offers are facilitated securely through your dashboard and coordinated via our technical Deal Desk.",
    },
    {
      question: "How do I list surplus laboratory instruments for sale?",
      answer:
        `Sign in with your email or Google account and choose "${SELL_EQUIPMENT_LABEL}". Select the item type, add specifications, photos, and an asking price range, then submit for review. Labmatrix publishes your listing after approval.`,
    },
  ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Cleaned-Up Hero Section */}
      <section className="relative bg-brand-blue-950 text-white pt-14 pb-20 px-4 sm:px-6 lg:px-8 border-b border-brand-blue-900">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center space-x-2 bg-brand-gold/15 border border-brand-gold/40 px-3.5 py-1 rounded-full text-xs font-bold text-brand-gold shadow-xs">
            <ShieldCheck className="w-3.5 h-3.5 text-brand-gold" />
            <span>Verified B2B Marketplace • Laboratory Instruments & Spares</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
            Buy & Sell Certified Pre-Owned <br className="hidden sm:inline" />
            <span className="text-brand-gold">
              Analytical Instruments & Spares
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
            India&apos;s dedicated B2B equipment marketplace connecting pharmaceutical labs, research institutes,
            and service engineers with verified specifications, transparent pricing, and direct quotes.
          </p>

          {/* Prominent Search Bar Form */}
          <form action="/listings" method="GET" className="max-w-2xl mx-auto pt-2">
            <div className="bg-white p-1.5 sm:p-2 rounded-2xl shadow-xl flex items-center gap-2 border border-slate-200">
              <div className="flex-1 flex items-center px-3 text-slate-700 min-w-0">
                <Search className="w-4 h-4 text-slate-400 mr-2.5 flex-shrink-0" />
                <input
                  name="query"
                  type="text"
                  placeholder="Search HPLC, GC-MS, Agilent, Waters, part no..."
                  className="w-full bg-transparent border-none focus:outline-none text-xs sm:text-sm text-slate-900 placeholder-slate-400"
                />
              </div>
              <button
                type="submit"
                className="bg-brand-blue hover:bg-brand-blue-500 text-white font-bold text-xs sm:text-sm px-4 sm:px-6 py-2.5 rounded-xl transition-all shadow-xs flex items-center space-x-1.5 flex-shrink-0"
              >
                <span>Find Machines</span>
                <ArrowRight className="w-3.5 h-3.5 text-brand-gold" />
              </button>
            </div>
          </form>

          {/* Quick Action CTAs */}
          <div className="mx-auto grid max-w-md grid-cols-2 gap-3 pt-2 sm:flex sm:max-w-none sm:flex-wrap sm:items-center sm:justify-center">
            <Link
              href="/listings/create"
              prefetch={false}
              className="inline-flex items-center justify-center gap-1.5 bg-brand-gold text-brand-blue-950 hover:bg-brand-gold-500 font-bold px-2 py-2 rounded-xl text-center text-xs sm:px-4 sm:text-sm transition-all shadow-xs"
            >
              <Tag className="w-3.5 h-3.5 shrink-0 text-brand-blue-950" />
              <span>{SELL_EQUIPMENT_LABEL}</span>
            </Link>

            <Link
              href="/requests/create"
              prefetch={false}
              className="inline-flex items-center justify-center gap-1.5 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold px-2 py-2 rounded-xl text-center text-xs sm:px-4 sm:text-sm transition-all"
            >
              <FileQuestion className="w-3.5 h-3.5 shrink-0 text-brand-gold" />
              <span className="sm:hidden">{SHORT_REQUEST_EQUIPMENT_LABEL}</span>
              <span className="hidden sm:inline">{REQUEST_EQUIPMENT_LABEL}</span>
            </Link>

            <Link
              href="/requests"
              className="col-span-2 inline-flex items-center justify-center space-x-1 text-slate-300 hover:text-white font-semibold px-3 py-2 text-xs sm:text-sm transition-colors"
            >
              <span>View Buyer Requests →</span>
            </Link>
          </div>

          {/* Single Trust Checkmark Strip */}
          <div className="flex flex-wrap items-center justify-center gap-y-2 gap-x-5 text-[11px] sm:text-xs text-slate-300 font-medium pt-3 border-t border-brand-blue-900/60">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-brand-gold flex-shrink-0" />
              <span>Admin-verified equipment</span>
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-brand-gold flex-shrink-0" />
              <span>Contact details kept private</span>
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-brand-gold flex-shrink-0" />
              <span>On-site or video inspection</span>
            </span>
          </div>
        </div>
      </section>

      {/* 2. Recently Listed Equipment (Live Inventory Above the Fold) */}
      {recentListings.length > 0 && (
        <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-8 gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                  Verified Inventory
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
                  Recently Listed Equipment
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Certified pre-owned and refurbished analytical instruments inspected for technical performance.
                </p>
              </div>
              <Link
                href="/listings"
                className="inline-flex items-center space-x-1 text-xs sm:text-sm font-bold text-brand-blue hover:text-brand-blue-500 transition-colors whitespace-nowrap"
              >
                <span>View all inventory</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
              {recentListings.map((item) => (
                <Link
                  key={item.id}
                  href={`/listings/${item.id}`}
                  className="group bg-white rounded-2xl border border-slate-200 hover:border-brand-blue shadow-2xs hover:shadow-md transition-all flex flex-row sm:flex-col overflow-hidden p-2.5 sm:p-0 gap-3 sm:gap-0"
                >
                  {/* Thumbnail Image Container */}
                  <div className="relative w-24 h-24 sm:w-full sm:h-auto sm:aspect-[4/3] flex-shrink-0 rounded-xl sm:rounded-none bg-slate-100 overflow-hidden">
                    {item.photos && item.photos.length > 0 ? (
                      <img
                        src={getOptimizedImageUrl(item.photos[0], IMAGE_PRESETS.CARD)}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 bg-slate-100">
                        <Tag className="w-5 h-5 sm:w-8 sm:h-8 mb-0.5 sm:mb-1" />
                        <span className="text-[9px] sm:text-[11px]">No photos</span>
                      </div>
                    )}

                    {/* Desktop Top Right Save Heart Button */}
                    <div className="hidden sm:flex absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-white/90 backdrop-blur-xs shadow-xs items-center justify-center hover:bg-white transition-colors">
                      <SaveListingButton listingId={item.id} />
                    </div>

                    {/* Desktop Condition Badge */}
                    <div className="hidden sm:block absolute bottom-2.5 left-2.5">
                      <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-white/95 text-slate-800 shadow-xs backdrop-blur-xs">
                        {item.condition || "Pre-Owned"}
                      </span>
                    </div>
                  </div>

                  {/* Listing Details */}
                  <div className="p-0 sm:p-4 flex-1 min-w-0 flex flex-col justify-between py-0.5 sm:py-4 sm:space-y-3">
                    <div>
                      {/* Top Tag Row */}
                      <div className="flex items-center gap-1.5 sm:justify-between text-[11px] mb-1">
                        <span className="font-bold text-brand-blue truncate bg-blue-50 sm:bg-transparent px-1.5 py-0.5 sm:px-0 sm:py-0 rounded text-[10px] sm:text-[11px] uppercase tracking-wider">
                          {item.condition || item.category}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="font-bold text-slate-900 text-xs sm:text-sm mt-0.5 sm:mt-1 line-clamp-2 group-hover:text-brand-blue transition-colors leading-snug">
                        {item.title}
                      </h3>

                      {/* Mobile Location Row */}
                      {item.location && (
                        <div className="flex sm:hidden items-center text-[10.5px] text-slate-500 mt-1 truncate">
                          <MapPin className="w-2.5 h-2.5 mr-1 text-slate-400 flex-shrink-0" />
                          <span className="truncate">{item.location}</span>
                        </div>
                      )}
                    </div>

                    {/* Price and Action Row */}
                    <div className="pt-1.5 sm:pt-3 sm:border-t sm:border-slate-100 flex items-center justify-between mt-auto">
                      <div>
                        <span className="text-[9.5px] sm:text-[10px] text-slate-400 block font-medium">Estimated Price</span>
                        <span className="text-sm sm:text-base font-black text-brand-blue">
                          {formatPrice(item.minPrice, item.maxPrice)}
                        </span>
                      </div>

                      {/* Desktop Location on bottom right */}
                      {item.location && (
                        <span className="hidden sm:flex text-[11px] text-slate-500 items-center gap-0.5 max-w-[120px] truncate">
                          <MapPin className="w-3 h-3 text-slate-400 flex-shrink-0" />
                          <span className="truncate">{item.location}</span>
                        </span>
                      )}

                      {/* Mobile Heart Button */}
                      <div className="sm:hidden flex items-center justify-center p-0.5">
                        <SaveListingButton listingId={item.id} />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3. Laboratories Are Looking For (Active Demand Board) */}
      {recentRequests.length > 0 && (
        <section className="py-12 sm:py-16 bg-slate-50 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-8 gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                  Active Demand
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
                  Laboratories Are Looking For
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Verified buyer sourcing requirements. Match an idle machine or spare part from your lab.
                </p>
              </div>
              <Link
                href="/requests"
                className="inline-flex items-center space-x-1 text-xs sm:text-sm font-bold text-brand-blue hover:text-brand-blue-500 transition-colors whitespace-nowrap"
              >
                <span>All buyer requests</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {recentRequests.map((req) => (
                <Link
                  key={req.id}
                  href={`/requests/${req.id}`}
                  className="group bg-white rounded-2xl border border-slate-200 hover:border-brand-blue shadow-2xs hover:shadow-md transition-all p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-[11px] mb-2">
                      <span className="font-bold text-brand-blue bg-blue-50 px-2 py-0.5 rounded-md">
                        {req.category}
                      </span>
                      <span className="text-slate-400 flex items-center gap-1 font-medium">
                        <Clock className="w-3 h-3" />
                        <span>{formatRelativeTime(req.createdAt)}</span>
                      </span>
                    </div>

                    <h3 className="font-bold text-slate-900 text-sm group-hover:text-brand-blue transition-colors leading-snug line-clamp-2">
                      {req.title}
                    </h3>

                    {(req.partNumber || req.compatibleWith) && (
                      <div className="mt-1.5 flex flex-wrap gap-1 text-[11px] font-mono text-slate-600">
                        {req.partNumber && (
                          <span className="bg-slate-100 px-1.5 py-0.5 rounded">
                            PN: {req.partNumber}
                          </span>
                        )}
                        {req.compatibleWith && (
                          <span className="bg-slate-100 px-1.5 py-0.5 rounded truncate max-w-[200px]">
                            For {req.compatibleWith}
                          </span>
                        )}
                      </div>
                    )}

                    <p className="text-xs text-slate-600 mt-2.5 line-clamp-2 leading-relaxed font-normal">
                      {req.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-brand-blue group-hover:text-brand-blue-500 flex items-center gap-1">
                      <span>Offer a unit</span>
                      <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Labmatrix Verified
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. Instrument Categories Browser */}
      <section className="py-14 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                Instrument Catalogs
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                Explore Laboratory Machinery
              </h2>
            </div>
            <Link
              href="/listings"
              className="text-xs sm:text-sm font-bold text-brand-blue hover:text-brand-blue-500 transition-colors"
            >
              All 13 categories →
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <Link
                  key={idx}
                  href={`/listings?category=${encodeURIComponent(cat.name)}`}
                  className="bg-slate-50/70 hover:bg-white p-5 rounded-2xl border border-slate-200 hover:border-brand-blue hover:shadow-md transition-all group flex flex-col justify-between"
                >
                  <div className="w-10 h-10 rounded-xl bg-white group-hover:bg-brand-blue flex items-center justify-center text-slate-700 group-hover:text-brand-gold transition-colors mb-4 shadow-2xs border border-slate-200/60">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm group-hover:text-brand-blue transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {cat.count}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. How It Works Section */}
      <section id="how-it-works" className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-blue">
              Simple & Transparent
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
              How It Works on Labmatrix
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              A streamlined, verified process to list surplus equipment, submit inquiries, and connect laboratories safely.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col">
              <div className="text-2xl font-black text-brand-blue mb-2">01</div>
              <h3 className="font-bold text-slate-900 text-base">
                Sell or Request Equipment &amp; Parts
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                Add specs, photos, and an asking price to sell an item. If you are buying, describe the equipment or spare part your lab needs.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col">
              <div className="text-2xl font-black text-brand-blue mb-2">02</div>
              <h3 className="font-bold text-slate-900 text-base">
                Send Inquiry / Request Quote
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                Submit questions or price proposals directly on any machine. Inquiries are handled promptly with verified specifications.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col">
              <div className="text-2xl font-black text-brand-blue mb-2">03</div>
              <h3 className="font-bold text-slate-900 text-base">
                Verified Handover & Inspection
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                Coordinate instrument inspections, calibration records verification, and secure logistics between laboratories.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5.5 Mobile App B2B Showcase Section */}
      <section className="py-14 bg-gradient-to-br from-slate-900 via-brand-blue-900 to-slate-950 text-white relative overflow-hidden border-y border-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(217,119,6,0.1),transparent_50%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Col: Copy + Feature Badges + Download Buttons (7 cols) */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center space-x-2 text-[11px] font-bold text-brand-gold bg-brand-gold/10 border border-brand-gold/30 px-3 py-1 rounded-full uppercase tracking-wider">
                <Smartphone className="w-3.5 h-3.5" />
                <span>Labmatrix On The Go</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight leading-tight">
                Trade Scientific Instruments &amp; Spares <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-200 to-amber-400">
                  Directly From Your Phone
                </span>
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                Stay ahead of fast-moving laboratory surplus. Get instant mobile alerts when new certified HPLC, GC-MS, spectroscopy modules, or buyer procurement inquiries are posted across India.
              </p>

              {/* Feature Highlights Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-3.5 flex items-start space-x-3">
                  <div className="p-2 rounded-lg bg-brand-gold/15 text-brand-gold flex-shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">Real-Time Alerts</h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">Instant deal &amp; quote notifications</p>
                  </div>
                </div>

                <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-3.5 flex items-start space-x-3">
                  <div className="p-2 rounded-lg bg-brand-gold/15 text-brand-gold flex-shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">Deal Desk</h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">Protected negotiation &amp; verified specs</p>
                  </div>
                </div>

                <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-3.5 flex items-start space-x-3">
                  <div className="p-2 rounded-lg bg-brand-gold/15 text-brand-gold flex-shrink-0">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">On-Site Listing</h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">Snap photos &amp; list directly from the lab</p>
                  </div>
                </div>
              </div>

              {/* Download Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="https://play.google.com/store/apps/details?id=com.labmatrix.market"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-900 transition-all shadow-md group"
                  aria-label="Download Labmatrix Android App on Google Play"
                >
                  <svg className="w-6 h-6 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3.609 1.814L13.792 12 3.61 22.186a2.37 2.37 0 0 1-.61-.942V2.756c.14-.366.353-.69.609-.942zm11.242 11.245l2.427 2.427-11.83 6.83 9.403-9.257zm0-2.118L5.448 1.684l11.83 6.83-2.427 2.427zm1.485 1.059l3.327 1.921a1.2 1.2 0 0 1 0 2.078l-3.327 1.921-2.07-2.07 2.07-1.85z" fill="url(#google-play-section-gradient)" />
                    <defs>
                      <linearGradient id="google-play-section-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#00E5FF" />
                        <stop offset="50%" stopColor="#00C853" />
                        <stop offset="100%" stopColor="#FFD600" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="text-left leading-tight">
                    <div className="text-[10px] uppercase tracking-wider text-slate-500 font-medium">GET IT ON</div>
                    <div className="text-sm font-bold text-slate-900 group-hover:text-brand-blue transition-colors">Google Play</div>
                  </div>
                </a>

                <div
                  className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-slate-800/60 border border-slate-700/70 text-slate-400 cursor-default shadow-xs"
                  title="iOS App Store version in development"
                >
                  <svg className="w-6 h-6 flex-shrink-0 text-slate-400" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.63-.77 1.06-1.84.94-2.91-.91.04-2.02.61-2.67 1.37-.58.67-1.1 1.76-.96 2.81 1.02.08 2.06-.5 2.69-1.27z" />
                  </svg>
                  <div className="text-left leading-tight">
                    <div className="text-[10px] uppercase tracking-wider text-slate-500 font-medium">Coming Soon on</div>
                    <div className="text-sm font-bold text-slate-300">App Store</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Col: Phone Mockup Card + QR Code (5 cols) */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="bg-gradient-to-b from-slate-800 to-slate-900 border border-slate-700/80 rounded-3xl p-6 shadow-xl max-w-sm w-full flex flex-col items-center text-center space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-white p-1.5 shadow-md flex items-center justify-center">
                  <Image
                    src="/icon.png"
                    alt="Labmatrix India App Icon"
                    width={56}
                    height={56}
                    className="w-full h-full object-contain rounded-xl"
                  />
                </div>

                <div>
                  <h3 className="text-base font-bold text-white">Labmatrix India</h3>
                  <p className="text-xs text-slate-400 mt-0.5">Android Marketplace App • Version 1.0</p>
                </div>

                {/* QR Code Container */}
                <div className="bg-white p-3 rounded-2xl shadow-inner border border-slate-200/80">
                  <Image
                    src="/app-qr.png"
                    alt="Scan QR code to install Labmatrix on Google Play"
                    width={160}
                    height={160}
                    className="w-40 h-40 object-contain rounded-lg"
                  />
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-semibold text-brand-gold">Scan with phone camera</p>
                  <p className="text-[11px] text-slate-400">Instantly open Google Play Store listing</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Frequently Asked Questions (FAQ) Section with Collapsible Accordions & Schema */}
      <section className="py-16 bg-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: toJsonLd(faqJsonLd) }}
        />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-blue">
              Common Questions
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
              Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1.5">
              Everything you need to know about buying, selling, and sourcing analytical instruments on Labmatrix.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <details
                key={idx}
                className="group bg-slate-50/70 hover:bg-slate-50 rounded-2xl border border-slate-200/80 p-4 sm:p-5 transition-all open:bg-white open:shadow-xs"
              >
                <summary className="font-bold text-slate-900 text-sm sm:text-base cursor-pointer list-none flex items-center justify-between gap-4 select-none">
                  <span className="flex items-start gap-2.5">
                    <span className="text-brand-gold font-black select-none">Q.</span>
                    <span>{faq.question}</span>
                  </span>
                  <ChevronDown className="w-4 h-4 text-slate-400 group-open:rotate-180 transition-transform flex-shrink-0" />
                </summary>
                <p className="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed pl-6 border-t border-slate-100 pt-3">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
