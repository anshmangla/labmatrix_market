import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, ExternalLink, ShieldCheck } from "lucide-react";
import { REQUEST_EQUIPMENT_LABEL, SELL_EQUIPMENT_LABEL } from "@/lib/marketplace-copy";

export default function Footer() {
  return (
    <footer className="mt-auto bg-slate-900 text-slate-400 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Col 1: Brand & Bio */}
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center bg-white/95 hover:bg-white px-3 py-1.5 rounded-xl transition-all shadow-xs"
            >
              <Image
                src="/logo.png"
                alt="Labmatrix - Refurbished & Pre-Owned Analytical Laboratory Instruments"
                width={150}
                height={32}
                className="h-7 w-auto object-contain"
              />
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed">
              Labmatrix Instrument India Pvt. Ltd. is a premier Indian marketplace
              and engineering provider for certified refurbished and pre-owned analytical machinery, spare parts,
              and turnkey laboratory solutions.
            </p>
            <div className="inline-flex items-center space-x-1.5 text-[11px] font-bold text-brand-gold bg-brand-gold/10 border border-brand-gold/25 px-2.5 py-1 rounded-full">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-gold" />
              <span>Verified Scientific Equipment</span>
            </div>

            {/* Mobile App Downloads */}
            <div className="pt-2 space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300 block">
                Mobile Marketplace App
              </span>
              <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-2">
                <a
                  href="https://play.google.com/store/apps/details?id=com.labmatrix.market"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700/90 border border-slate-700/80 transition-all text-white group shadow-xs"
                  aria-label="Get it on Google Play"
                >
                  <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3.609 1.814L13.792 12 3.61 22.186a2.37 2.37 0 0 1-.61-.942V2.756c.14-.366.353-.69.609-.942zm11.242 11.245l2.427 2.427-11.83 6.83 9.403-9.257zm0-2.118L5.448 1.684l11.83 6.83-2.427 2.427zm1.485 1.059l3.327 1.921a1.2 1.2 0 0 1 0 2.078l-3.327 1.921-2.07-2.07 2.07-1.85z" fill="url(#google-play-footer-gradient)" />
                    <defs>
                      <linearGradient id="google-play-footer-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#00E5FF" />
                        <stop offset="50%" stopColor="#00C853" />
                        <stop offset="100%" stopColor="#FFD600" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="text-left leading-tight">
                    <div className="text-[9px] uppercase tracking-wider text-slate-400">GET IT ON</div>
                    <div className="text-xs font-bold text-white group-hover:text-brand-gold transition-colors">Google Play</div>
                  </div>
                </a>
                <div
                  className="inline-flex items-center gap-2.5 px-3 py-2 rounded-xl bg-slate-800/40 border border-slate-800 text-slate-400 cursor-default shadow-xs"
                  title="iOS version coming soon"
                >
                  <svg className="w-5 h-5 flex-shrink-0 text-slate-400" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.63-.77 1.06-1.84.94-2.91-.91.04-2.02.61-2.67 1.37-.58.67-1.1 1.76-.96 2.81 1.02.08 2.06-.5 2.69-1.27z" />
                  </svg>
                  <div className="text-left leading-tight">
                    <div className="text-[9px] uppercase tracking-wider text-slate-500">Coming Soon on</div>
                    <div className="text-xs font-bold text-slate-300">App Store</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Col 2: Marketplace Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Marketplace Catalogs
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  href="/listings"
                  className="hover:text-white transition-colors"
                >
                  Browse Refurbished &amp; Used Equipment
                </Link>
              </li>
              <li>
                <Link
                  href="/new-instruments"
                  className="hover:text-white transition-colors"
                >
                  Brand New Instruments
                </Link>
              </li>
              <li>
                <Link
                  href="/spare-parts"
                  className="hover:text-white transition-colors"
                >
                  Refurbished Spare Parts &amp; Modules
                </Link>
              </li>
              <li>
                <Link
                  href="/requests"
                  className="hover:text-white transition-colors"
                >
                  Active Buyer Procurement Requests
                </Link>
              </li>
              <li>
                <Link
                  href="/listings/create"
                  className="hover:text-brand-gold font-semibold transition-colors"
                >
                  {SELL_EQUIPMENT_LABEL}
                </Link>
              </li>
              <li>
                <Link
                  href="/requests/create"
                  className="hover:text-brand-gold font-semibold transition-colors"
                >
                  {REQUEST_EQUIPMENT_LABEL}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Company & Direct Services */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Corporate & Services
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  href="/contact"
                  className="hover:text-white transition-colors font-semibold text-slate-200"
                >
                  Contact Us & Direct Inquiries
                </Link>
              </li>
              <li>
                <Link
                  href="/#how-it-works"
                  className="hover:text-white transition-colors"
                >
                  How Verification Works
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-white transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <a
                  href="https://www.labmatrixindia.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1 text-slate-400 hover:text-brand-gold transition-colors"
                >
                  <span>Official Main Site (labmatrixindia.com)</span>
                  <ExternalLink className="w-3 h-3 ml-0.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.labmatrixindia.com/service/amc-and-preventive-maintenance.php"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  AMC & Preventive Maintenance
                </a>
              </li>
              <li>
                <a
                  href="https://www.labmatrixindia.com/service/re-engineering-services--or--pre-owned-or--refurbished-analytical-instruments.php"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Refurbished Instrument Calibration
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Official Contacts */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Headquarters & Support
            </h4>
            <div className="space-y-2.5 text-xs">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-brand-gold flex-shrink-0 mt-0.5" />
                <span className="leading-snug">
                  LABMATRIX INSTRUMENT INDIA PVT LTD<br />
                  514/5, Mehrauli, New Delhi – 110030
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-brand-gold flex-shrink-0" />
                <a
                  href="tel:+917303040804"
                  className="font-bold text-white hover:text-brand-gold transition-colors"
                >
                  +91 7303040804
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-brand-gold flex-shrink-0" />
                <a
                  href="mailto:sales@labmatrixindia.com"
                  className="text-slate-300 hover:text-white transition-colors break-all"
                >
                  sales@labmatrixindia.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 mt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-300">
          <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 text-center sm:text-left text-slate-300">
            <p>
              &copy; {new Date().getFullYear()} LABMATRIX INSTRUMENT INDIA PVT LTD. All rights reserved.
            </p>
            <span className="hidden sm:inline text-slate-500">•</span>
            <p>
              Engineered &amp; Developed by{" "}
              <a
                href="https://anshmangla.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white hover:text-brand-gold transition-colors underline decoration-slate-400 hover:decoration-brand-gold underline-offset-2"
              >
                Ansh Mangla
              </a>
            </p>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-1 text-slate-300">
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact Sales
            </Link>
            <span className="text-slate-500">•</span>
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span className="text-slate-500">•</span>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <span className="text-slate-500">•</span>
            <a
              href="https://www.labmatrixindia.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              labmatrixindia.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
