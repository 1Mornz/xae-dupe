import Image from "next/image";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="bg-deep px-8 pb-10 pt-16 lg:px-16">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-2 gap-8 border-b border-white/[0.07] pb-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-12">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="mb-4 inline-flex" aria-label="Boat Wash home">
              <Image
                src="/images/boatwash-logo-source.png"
                alt="Boat Wash logo"
                width={1024}
                height={1024}
                className="h-[75px] w-auto"
              />
            </Link>
            <p className="text-[0.85rem] leading-[1.7] text-white/35">
              We handle the upkeep so your boat is always ready when you are. Mobile, subscription-based boat
              cleaning for interior care, exterior washing, seasonal prep, and ongoing maintenance.
            </p>
          </div>
          <div>
            <h5 className="mb-5 text-[0.72rem] font-bold uppercase tracking-[0.18em] text-white/40">Services</h5>
            <Link href="#services" className="mb-2.5 block text-[0.85rem] text-white/50 transition-colors hover:text-white">
              Interior Cleaning
            </Link>
            <Link href="#services" className="mb-2.5 block text-[0.85rem] text-white/50 transition-colors hover:text-white">
              Exterior Cleaning
            </Link>
            <Link href="#services" className="mb-2.5 block text-[0.85rem] text-white/50 transition-colors hover:text-white">
              Interior + Exterior
            </Link>
            <Link href="#services" className="mb-2.5 block text-[0.85rem] text-white/50 transition-colors hover:text-white">
              Restoration Services
            </Link>
            <Link href="#services" className="mb-2.5 block text-[0.85rem] text-white/50 transition-colors hover:text-white">
              Seasonal Prep
            </Link>
          </div>
          <div>
            <h5 className="mb-5 text-[0.72rem] font-bold uppercase tracking-[0.18em] text-white/40">Plans</h5>
            <Link href="#pricing" className="mb-2.5 block text-[0.85rem] text-white/50 transition-colors hover:text-white">
              Weekly
            </Link>
            <Link href="#pricing" className="mb-2.5 block text-[0.85rem] text-white/50 transition-colors hover:text-white">
              Bi-Weekly
            </Link>
            <Link href="#pricing" className="mb-2.5 block text-[0.85rem] text-white/50 transition-colors hover:text-white">
              Monthly
            </Link>
            <Link href="#pricing" className="mb-2.5 block text-[0.85rem] text-white/50 transition-colors hover:text-white">
              Quarterly
            </Link>
          </div>
          <div>
            <h5 className="mb-5 text-[0.72rem] font-bold uppercase tracking-[0.18em] text-white/40">Company</h5>
            <Link href="#process" className="mb-2.5 block text-[0.85rem] text-white/50 transition-colors hover:text-white">
              How It Works
            </Link>
            <Link href="#faq" className="mb-2.5 block text-[0.85rem] text-white/50 transition-colors hover:text-white">
              FAQ
            </Link>
            <Link href="#contact" className="mb-2.5 block text-[0.85rem] text-white/50 transition-colors hover:text-white">
              Get a Quote
            </Link>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-center text-[0.78rem] text-white/20 lg:flex-row lg:text-left">
          <span>© 2026 Boat Wash LLC. All rights reserved.</span>
          <span>Mobile boat cleaning service.</span>
        </div>
      </div>
    </footer>
  );
}
