import Image from "next/image";
import Link from "next/link";
import { xaeServices } from "@/lib/xae-services";

export function SiteFooter() {
  return (
    <footer className="bg-deep px-8 pb-10 pt-16 lg:px-16">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-2 gap-8 border-b border-white/[0.07] pb-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-12">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="mb-5 inline-flex" aria-label="XAE Detailing home">
              <Image
                src="/images/xae-detailing-logo-horizontal-white.png"
                alt="XAE Detailing logo"
                width={580}
                height={250}
                className="h-[82px] w-auto"
              />
            </Link>
            <p className="text-[0.85rem] leading-[1.7] text-white/35">
              Professional detailing for aircraft, boats, cars, trucks, and specialty vehicles. Cleaned,
              corrected, protected, and maintained with the right process for the surface.
            </p>
          </div>
          <div>
            <h5 className="mb-5 text-[0.72rem] font-bold uppercase tracking-[0.18em] text-white/40">Services</h5>
            {xaeServices.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="mb-2.5 block text-[0.85rem] text-white/50 transition-colors hover:text-white"
              >
                {service.shortTitle}
              </Link>
            ))}
            <Link href="/#services" className="mb-2.5 block text-[0.85rem] text-white/50 transition-colors hover:text-white">
              Service Overview
            </Link>
          </div>
          <div>
            <h5 className="mb-5 text-[0.72rem] font-bold uppercase tracking-[0.18em] text-white/40">Detailing</h5>
            <Link href="/#services" className="mb-2.5 block text-[0.85rem] text-white/50 transition-colors hover:text-white">
              Interior Care
            </Link>
            <Link href="/#services" className="mb-2.5 block text-[0.85rem] text-white/50 transition-colors hover:text-white">
              Exterior Wash
            </Link>
            <Link href="/#services" className="mb-2.5 block text-[0.85rem] text-white/50 transition-colors hover:text-white">
              Correction
            </Link>
            <Link href="/#services" className="mb-2.5 block text-[0.85rem] text-white/50 transition-colors hover:text-white">
              Protection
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
          <span>© 2026 XAE Detailing. All rights reserved.</span>
          <span>Professional detailing for planes, boats, and vehicles.</span>
        </div>
      </div>
    </footer>
  );
}
