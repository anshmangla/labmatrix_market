"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";

function NavbarSearchForm({ onSearch }: { onSearch: (query: string) => void }) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <form
      role="search"
      aria-label="Marketplace search"
      onSubmit={(event) => {
        event.preventDefault();
        onSearch(String(new FormData(event.currentTarget).get("query") ?? "").trim());
      }}
      className="mx-auto flex max-w-3xl gap-2"
    >
      <label htmlFor="navbar-search-query" className="sr-only">Search equipment or parts</label>
      <input
        ref={inputRef}
        id="navbar-search-query"
        name="query"
        type="search"
        defaultValue={pathname === "/listings" ? searchParams.get("query") ?? "" : ""}
        placeholder="Model, brand, or part number"
        className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-base text-slate-900 placeholder-slate-500 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 focus:outline-none sm:text-sm"
      />
      <button
        type="submit"
        aria-label="Submit search"
        className="inline-flex min-w-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-blue px-3 text-sm font-bold text-white hover:bg-brand-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue sm:px-4"
      >
        <Search aria-hidden="true" className="h-4 w-4" />
        <span className="hidden sm:inline">Search</span>
      </button>
    </form>
  );
}

export default function NavbarSearch({ onOpen }: { onOpen: () => void }) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function closeOnOutsidePointer(event: PointerEvent) {
      if (!searchRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePointer);
  }, [isOpen]);

  function closeSearch() {
    setIsOpen(false);
    triggerRef.current?.focus({ preventScroll: true });
  }

  function handleSearch(query: string) {
    closeSearch();
    router.push(query ? `/listings?query=${encodeURIComponent(query)}` : "/listings");
  }

  return (
    <div
      ref={searchRef}
      className="ml-auto shrink-0"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
      }}
      onKeyDown={(event) => {
        if (isOpen && event.key === "Escape") {
          event.preventDefault();
          closeSearch();
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-label="Search marketplace"
        aria-expanded={isOpen}
        aria-controls="navbar-search-panel"
        onClick={() => {
          if (isOpen) {
            closeSearch();
          } else {
            onOpen();
            setIsOpen(true);
          }
        }}
        className="inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-xl px-2.5 text-xs font-bold text-slate-700 hover:bg-slate-100 hover:text-brand-blue focus-visible:outline-2 focus-visible:outline-brand-blue aria-expanded:bg-blue-50 aria-expanded:text-brand-blue"
      >
        {isOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Search aria-hidden="true" className="h-5 w-5" />}
        <span className="hidden sm:inline">Search</span>
      </button>
      <div
        id="navbar-search-panel"
        hidden={!isOpen}
        className="absolute inset-x-0 top-full border-y border-slate-200 bg-white px-4 py-4 shadow-lg sm:px-6"
      >
        {isOpen && (
          <Suspense fallback={null}>
            <NavbarSearchForm onSearch={handleSearch} />
          </Suspense>
        )}
      </div>
    </div>
  );
}
