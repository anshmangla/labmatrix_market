"use client";

import React, { useState, useEffect, useEffectEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Search,
  Filter,
  PlusCircle,
  ShieldCheck,
  Tag,
  MapPin,
  ExternalLink,
  ArrowRight,
  SlidersHorizontal,
  IndianRupee,
} from "lucide-react";
import { getOptimizedImageUrl, IMAGE_PRESETS } from "@/lib/images";
import LoadMoreButton from "@/components/listings/LoadMoreButton";
import { formatPrice } from "@/lib/formatters";
import { SELL_EQUIPMENT_LABEL } from "@/lib/marketplace-copy";
import SaveListingButton from "@/components/listings/SaveListingButton";

export interface Listing {
  id: string;
  title: string;
  description: string;
  category: string;
  minPrice: number;
  maxPrice: number;
  condition: string;
  location: string;
  photos: string[];
  quantity?: number;
  createdAt: string;
  status: string;
}

const CATEGORIES = [
  "ALL",
  "HPLC & UHPLC",
  "GC & GC-MS",
  "UV-Vis & FTIR",
  "AAS",
  "ICP-OES & ICP-MS",
  "DSC-TGA & DMA",
  "Dissolution Testers",
  "Stability Chambers",
  "Particle Analyzers",
  "Centrifuges & Shakers",
  "Karl Fischer & Titrators",
  "Other Lab Equipment",
];

const PRICE_TIERS = [
  { label: "All Prices", min: "", max: "" },
  { label: "Under ₹3 Lakh", min: "", max: "300000" },
  { label: "₹3L - ₹8 Lakh", min: "300000", max: "800000" },
  { label: "₹8L - ₹20 Lakh", min: "800000", max: "2000000" },
  { label: "₹20 Lakh+", min: "2000000", max: "" },
];

const STATUS_OPTIONS: { label: string; value: "ALL" | "AVAILABLE" | "SOLD" }[] = [
  { label: "Available / In Stock", value: "AVAILABLE" },
  { label: "All Items", value: "ALL" },
  { label: "Sold Out", value: "SOLD" },
];

const PAGE_SIZE = 30;

/** Appends items that aren't already in the list (pages can shift while new items are posted). */
function appendUnique<T extends { id: string }>(prev: T[], next: T[]): T[] {
  const seen = new Set(prev.map((item) => item.id));
  return [...prev, ...next.filter((item) => !seen.has(item.id))];
}

export default function ListingsClient({
  initialListings = [],
}: {
  initialListings?: Listing[];
}) {
  const searchParams = useSearchParams();
  const urlCategory = searchParams.get("category");
  const urlQuery = searchParams.get("query");
  const urlStatus = searchParams.get("status");

  const [listings, setListings] = useState<Listing[]>(initialListings);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(initialListings.length >= PAGE_SIZE);
  const [loadingMore, setLoadingMore] = useState(false);
  const [loading, setLoading] = useState(initialListings.length === 0);
  const [search, setSearch] = useState(urlQuery || "");
  const [selectedCategory, setSelectedCategory] = useState(
    urlCategory && CATEGORIES.includes(urlCategory) ? urlCategory : "ALL"
  );
  const [selectedStatus, setSelectedStatus] = useState<"ALL" | "AVAILABLE" | "SOLD">(
    urlStatus === "ALL" || urlStatus === "SOLD" ? urlStatus : "AVAILABLE"
  );
  const [selectedPriceTier, setSelectedPriceTier] = useState(0);
  const [hasUserInteracted, setHasUserInteracted] = useState(Boolean(urlStatus));

  // Sync state if searchParams change in the URL (detected during render; the initial
  // state above already reflects the URL on first render)
  const urlKey = searchParams.toString();
  const [prevUrlKey, setPrevUrlKey] = useState(urlKey);
  if (urlKey !== prevUrlKey) {
    setPrevUrlKey(urlKey);
    const cat = searchParams.get("category");
    if (cat && CATEGORIES.includes(cat)) {
      setSelectedCategory(cat);
      setHasUserInteracted(true);
    } else if (!cat && selectedCategory !== "ALL") {
      setSelectedCategory("ALL");
      setHasUserInteracted(true);
    }

    const stat = searchParams.get("status");
    if (stat === "AVAILABLE" || stat === "SOLD" || stat === "ALL") {
      setSelectedStatus(stat);
      setHasUserInteracted(true);
    } else if (!stat && selectedStatus !== "AVAILABLE") {
      setSelectedStatus("AVAILABLE");
      setHasUserInteracted(true);
    }

    const q = searchParams.get("query");
    if (q !== null && q !== search) {
      setSearch(q);
      setHasUserInteracted(true);
    }
  }

  const buildListingsUrl = () => {
    let url = `/api/listings?itemType=MACHINE&limit=${PAGE_SIZE}&`;
    if (selectedCategory !== "ALL") {
      url += `category=${encodeURIComponent(selectedCategory)}&`;
    }
    if (selectedStatus !== "ALL") {
      url += `status=${encodeURIComponent(selectedStatus)}&`;
    }
    if (search.trim()) {
      url += `query=${encodeURIComponent(search.trim())}&`;
    }

    const tier = PRICE_TIERS[selectedPriceTier];
    if (tier.min) url += `minPrice=${tier.min}&`;
    if (tier.max) url += `maxPrice=${tier.max}&`;
    return url;
  };

  const fetchListings = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${buildListingsUrl()}page=1`);
      const data = await res.json();
      if (data?.listings) {
        setListings(data.listings);
        setPage(1);
        setHasMore(1 < (data.pagination?.totalPages ?? 1));
      }
    } catch (err) {
      console.error("Fetch listings error:", err);
    } finally {
      setLoading(false);
    }
  };

  const loadMoreListings = async () => {
    setLoadingMore(true);
    try {
      const nextPage = page + 1;
      const res = await fetch(`${buildListingsUrl()}page=${nextPage}`);
      const data = await res.json();
      if (data?.listings) {
        setListings((prev) => appendUnique(prev, data.listings));
        setPage(nextPage);
        setHasMore(nextPage < (data.pagination?.totalPages ?? nextPage));
      }
    } catch (err) {
      console.error("Load more error:", err);
    } finally {
      setLoadingMore(false);
    }
  };

  // Refetch when a filter changes; reads the latest search text and interaction state when it runs
  const refetchForFilters = useEffectEvent(() => {
    // Skip re-fetching on mount if initial listings were already provided from SSR
    if (!hasUserInteracted && initialListings.length > 0) {
      return;
    }
    fetchListings();
  });
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- shows the loading state while new results are fetched
    refetchForFilters();
  }, [selectedCategory, selectedPriceTier, selectedStatus]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setHasUserInteracted(true);
    fetchListings();
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-brand-blue bg-brand-blue-50 border border-brand-blue-100 px-3 py-1 rounded-full mb-2">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-gold-600" />
              <span>Verified Equipment Catalog • Direct Quotations</span>
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900">
              Refurbished &amp; Pre-Owned Equipment
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Verified refurbished and pre-owned analytical instruments available across pharmaceutical &amp;
              chemical laboratories.
            </p>
          </div>

          <Link
            href="/listings/create"
            className="inline-flex items-center space-x-2 px-5 py-3 rounded-xl bg-brand-gold text-brand-blue hover:bg-brand-gold-300 font-bold text-sm shadow-md transition-all self-start md:self-auto"
          >
            <PlusCircle className="w-4 h-4 text-brand-blue" />
            <span>{SELL_EQUIPMENT_LABEL}</span>
          </Link>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-white p-4 rounded-2xl shadow-xs border border-slate-200 mb-8 space-y-4">
          <form onSubmit={handleSearchSubmit} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Search refurbished models, brands (Waters, Agilent, Shimadzu, Thermo Fisher)..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-blue focus:bg-white"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 bg-brand-blue hover:bg-brand-blue-500 text-white text-sm font-semibold rounded-xl transition-colors"
            >
              Search
            </button>
          </form>

          {/* Category Chips */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center pr-2 flex-shrink-0">
              <Filter className="w-3.5 h-3.5 mr-1 text-brand-blue" /> Category:
            </span>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setHasUserInteracted(true);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? "bg-brand-blue text-white shadow-xs"
                    : "bg-slate-100 hover:bg-brand-blue-50 hover:text-brand-blue text-slate-600"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Availability / Status Chips */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-1 pt-1 border-t border-slate-100 scrollbar-none">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center pr-2 flex-shrink-0">
              <SlidersHorizontal className="w-3.5 h-3.5 mr-1 text-brand-blue" /> Status:
            </span>
            {STATUS_OPTIONS.map((opt) => {
              const isSelected = selectedStatus === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    setSelectedStatus(opt.value);
                    setHasUserInteracted(true);
                  }}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                    isSelected
                      ? opt.value === "AVAILABLE"
                        ? "bg-emerald-600 text-white shadow-xs"
                        : opt.value === "SOLD"
                        ? "bg-rose-600 text-white shadow-xs"
                        : "bg-brand-blue text-white shadow-xs"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-600"
                  }`}
                >
                  {opt.value === "AVAILABLE" && (
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isSelected ? "bg-white" : "bg-emerald-500"
                      }`}
                    />
                  )}
                  {opt.value === "SOLD" && (
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isSelected ? "bg-white" : "bg-rose-500"
                      }`}
                    />
                  )}
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>

          {/* Price Range Chips */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-1 pt-1 border-t border-slate-100 scrollbar-none">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center pr-2 flex-shrink-0">
              <IndianRupee className="w-3.5 h-3.5 mr-1" /> Budget:
            </span>
            {PRICE_TIERS.map((tier, idx) => (
              <button
                key={tier.label}
                type="button"
                onClick={() => {
                  setSelectedPriceTier(idx);
                  setHasUserInteracted(true);
                }}
                className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedPriceTier === idx
                    ? "bg-slate-900 text-white shadow-xs"
                    : "bg-slate-100 hover:bg-slate-200 text-slate-600"
                }`}
              >
                {tier.label}
              </button>
            ))}
          </div>
        </div>

        {/* Listings Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-slate-200 p-4 space-y-4 animate-pulse"
              >
                <div className="bg-slate-200 rounded-xl aspect-[4/3] w-full" />
                <div className="h-4 bg-slate-200 rounded w-3/4" />
                <div className="h-3 bg-slate-200 rounded w-1/2" />
                <div className="h-6 bg-slate-200 rounded w-1/3" />
              </div>
            ))}
          </div>
        ) : listings.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-lg mx-auto my-12">
            <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400 mb-4">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-800">
              No equipment found
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              No listings matched your filters. Try selecting &quot;All Prices&quot;
              or resetting the category.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("ALL");
                  setSelectedPriceTier(0);
                  setSearch("");
                  setSelectedStatus("AVAILABLE");
                  setHasUserInteracted(true);
                }}
                className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Reset All Filters
              </button>
              <Link
                href="/listings/create"
                className="inline-flex items-center space-x-2 px-4 py-2 bg-brand-gold text-brand-blue hover:bg-brand-gold-300 font-bold rounded-xl text-xs shadow-xs"
              >
                <PlusCircle className="w-4 h-4 text-brand-blue" />
                <span>{SELL_EQUIPMENT_LABEL}</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {listings.map((item, idx) => (
              <Link
                key={item.id}
                href={`/listings/${item.id}`}
                className="group bg-white rounded-2xl border border-slate-200 hover:border-brand-blue shadow-xs hover:shadow-lg transition-all flex flex-col overflow-hidden"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                  <div className="absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-white/90 backdrop-blur-xs shadow-xs flex items-center justify-center hover:bg-white transition-colors">
                    <SaveListingButton listingId={item.id} />
                  </div>
                  {item.photos && item.photos.length > 0 ? (
                    <img
                      src={getOptimizedImageUrl(item.photos[0], IMAGE_PRESETS.CARD)}
                      alt={item.title}
                      width={600}
                      height={450}
                      loading={idx < 3 ? "eager" : "lazy"}
                      fetchPriority={idx === 0 ? "high" : "auto"}
                      decoding="async"
                      className={`w-full h-full object-cover group-hover:scale-105 transition-all duration-300 ${
                        item.status === "SOLD" ? "grayscale-[40%] contrast-[0.95] opacity-90" : ""
                      }`}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 bg-slate-100">
                      <Tag className="w-8 h-8 mb-2" />
                      <span className="text-xs">No photos provided</span>
                    </div>
                  )}

                  {/* Badges (Top Left) */}
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 items-center">
                    <span className="bg-brand-blue-900/85 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md">
                      {item.category}
                    </span>
                    {item.quantity && item.quantity > 1 ? (
                      <span className="bg-amber-500/90 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow-xs">
                        Qty: {item.quantity}
                      </span>
                    ) : null}
                  </div>

                  {/* Status Pill Badge (Top Right) */}
                  {item.status === "SOLD" && (
                    <div className="absolute top-3 right-3 z-10">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider shadow-md border border-white/20">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                        Sold Out
                      </span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-bold text-slate-900 group-hover:text-brand-blue text-base leading-snug line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-2 mt-1.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 space-y-2">
                    {/* Price Range & Inquire CTA */}
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
                          {item.status === "SOLD" ? "Price Realized (Sold)" : "Expected Price"}
                        </span>
                        <span className={`text-base font-extrabold ${item.status === "SOLD" ? "text-slate-600" : "text-brand-blue"}`}>
                          {formatPrice(item.minPrice, item.maxPrice)}
                        </span>
                      </div>

                      <div className="flex items-center space-x-1.5">
                        {item.status === "SOLD" ? (
                          <span className="text-xs font-bold text-amber-800 bg-amber-50 group-hover:bg-amber-100/90 border border-amber-200/90 px-3 py-1.5 rounded-xl transition-all flex items-center space-x-1.5 shadow-2xs">
                            <span>Request Similar</span>
                            <ArrowRight className="w-3 h-3 text-amber-700 group-hover:translate-x-0.5 transition-transform" />
                          </span>
                        ) : (
                          <span className="text-xs font-bold text-brand-blue group-hover:text-brand-blue-500 bg-brand-blue-50 group-hover:bg-brand-blue-100/70 px-3 py-1.5 rounded-xl transition-colors flex items-center space-x-1">
                            <span>Inquire</span>
                            <ExternalLink className="w-3 h-3" />
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Metadata */}
                    <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                      <span className="flex items-center">
                        <MapPin className="w-3 h-3 mr-1 text-slate-400" />
                        {item.location || "India"}
                      </span>
                      <span className="text-brand-blue font-semibold bg-brand-blue-50 px-2 py-0.5 rounded">
                        {item.condition}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {!loading && listings.length > 0 && (
          <LoadMoreButton hasMore={hasMore} loading={loadingMore} onClick={loadMoreListings} />
        )}
      </div>
    </div>
  );
}
