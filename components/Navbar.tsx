
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Data Recovery", href: "/data-recovery" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const brands = [
  { name: "Dell", href: "/brands/dell", description: "Dell Laptop Service", logo: "/dell.png" },
  { name: "HP", href: "/brands/hp", description: "HP Laptop Service", logo: "/hp.png" },
  { name: "Lenovo", href: "/brands/lenovo", description: "Lenovo Laptop Service", logo: "/lenovo.png" },
  { name: "ASUS", href: "/brands/asus", description: "ASUS Laptop Service", logo: "/asus.png" },
  { name: "Acer", href: "/brands/acer", description: "Acer Laptop Service", logo: "/acer.png" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [branchesOpen, setBranchesOpen] = useState(false);
  const [brandsOpen, setBrandsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#3A3A3A] bg-[#262626] shadow-sm">
      <nav className="relative mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">

        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/logo.png"
            alt="iFlow Systems"
            width={210}
            height={65}
            priority
            className="h-auto w-[190px] object-contain"
          />
        </Link>

        {/* Navigation */}
        <div className="hidden items-center gap-8 md:flex">

          {navLinks.slice(0, 2).map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-white transition-colors hover:text-[#80C41C]"
            >
              {link.name}
            </Link>
          ))}

          {/* Brands Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setBrandsOpen(!brandsOpen);
                setBranchesOpen(false);
              }}
              className="flex items-center gap-1 text-sm font-medium text-white transition-colors hover:text-[#80C41C]"
            >
              Brands
              <span
                className={`text-xs transition-transform ${
                  brandsOpen ? "rotate-180" : ""
                }`}
              >
                ▼
              </span>
            </button>

            {brandsOpen && (
              <div className="absolute left-1/2 top-full z-50 mt-5 w-[min(540px,90vw)] -translate-x-1/2 rounded-[26px] border border-white/80 bg-white/95 p-5 shadow-[0_24px_70px_rgba(25,55,20,0.18)] backdrop-blur-xl">
                <div className="mb-4 flex items-center justify-between px-1">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#6B9F2B]">Explore our expertise</p>
                    <p className="mt-1 text-lg font-extrabold text-[#252525]">Laptop Brands</p>
                  </div>
                  <span className="rounded-full bg-[#F0F8E9] px-3 py-1 text-[11px] font-semibold text-[#5F9415]">5 Brands</span>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {brands.map((brand) => (
                    <Link key={brand.name} href={brand.href} onClick={() => setBrandsOpen(false)} className="group flex min-h-[132px] flex-col items-center justify-center rounded-2xl border border-[#E8EDE4] bg-white px-3 py-4 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#A8D66B] hover:bg-[#FBFEF8] hover:shadow-[0_10px_28px_rgba(128,196,28,0.16)]">
                      <div className="flex h-14 w-full items-center justify-center rounded-xl bg-[#F7F9F5] p-2 transition-colors group-hover:bg-[#F0F8E9]">
                        <Image src={brand.logo} alt={`${brand.name} logo`} width={100} height={58} className="max-h-11 w-auto object-contain" />
                      </div>
                      <span className="mt-3 text-sm font-bold text-[#252525] transition-colors group-hover:text-[#5F9415]">{brand.name}</span>
                      <span className="mt-0.5 text-[10px] font-medium text-[#858585]">Laptop Service</span>
                    </Link>
                  ))}
                </div>
                <Link href="/brands" onClick={() => setBrandsOpen(false)} className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-[#F0F8E9] px-4 py-3 text-sm font-bold text-[#477B12] transition-all duration-300 hover:bg-[#80C41C] hover:text-white">
                  View All Brands <span aria-hidden="true">→</span>
                </Link>
              </div>
            )}
          </div>

          {/* Data Recovery */}
          <Link
            href="/data-recovery"
            className="text-sm font-medium text-white transition-colors hover:text-[#80C41C]"
          >
            Data Recovery
          </Link>

          {navLinks.slice(3).map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-white transition-colors hover:text-[#80C41C]"
            >
              {link.name}
            </Link>
          ))}

          {/* Branches Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setBranchesOpen(!branchesOpen);
                setBrandsOpen(false);
              }}
              className="flex items-center gap-1 text-sm font-medium text-white transition-colors hover:text-[#80C41C]"
            >
              Branches
              <span
                className={`text-xs transition-transform ${
                  branchesOpen ? "rotate-180" : ""
                }`}
              >
                ▼
              </span>
            </button>

            {branchesOpen && (
              <div className="absolute right-0 top-full z-50 mt-5 w-[min(410px,90vw)] rounded-[26px] border border-white/80 bg-white/95 p-5 shadow-[0_24px_70px_rgba(25,55,20,0.18)] backdrop-blur-xl">
                <div className="mb-4 px-1">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#6B9F2B]">Find us nearby</p>
                  <p className="mt-1 text-lg font-extrabold text-[#252525]">Our Service Centers</p>
                </div>

                <div className="space-y-3">
                  <Link href="/omr" onClick={() => setBranchesOpen(false)} className="group flex items-center gap-3 rounded-2xl border border-[#E8EDE4] bg-white p-3 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A8D66B] hover:bg-[#FBFEF8] hover:shadow-[0_10px_26px_rgba(128,196,28,0.13)]">
                    <div className="relative h-[76px] w-[96px] shrink-0 overflow-hidden rounded-xl bg-[#F0F8E9]">
                      <Image src="/homepage.png" alt="iFLOW laptop service center" fill sizes="96px" className="object-cover transition-transform duration-500 group-hover:scale-110" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F0F8E9] text-xs text-[#5F9415]">📍</span>
                        <p className="text-sm font-bold text-[#252525] group-hover:text-[#5F9415]">OMR – Thoraipakkam</p>
                      </div>
                      <p className="mt-1.5 pl-7 text-xs text-[#858585]">Laptop Service Center</p>
                    </div>
                    <span className="pr-1 text-lg text-[#80C41C] transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </Link>

                  <Link href="/ecr" onClick={() => setBranchesOpen(false)} className="group flex items-center gap-3 rounded-2xl border border-[#E8EDE4] bg-white p-3 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A8D66B] hover:bg-[#FBFEF8] hover:shadow-[0_10px_26px_rgba(128,196,28,0.13)]">
                    <div className="relative h-[76px] w-[96px] shrink-0 overflow-hidden rounded-xl bg-[#F0F8E9]">
                      <Image src="/hero-bg.png" alt="iFLOW laptop service center" fill sizes="96px" className="object-cover transition-transform duration-500 group-hover:scale-110" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F0F8E9] text-xs text-[#5F9415]">📍</span>
                        <p className="text-sm font-bold text-[#252525] group-hover:text-[#5F9415]">ECR – Neelankarai</p>
                      </div>
                      <p className="mt-1.5 pl-7 text-xs text-[#858585]">Laptop Service Center</p>
                    </div>
                    <span className="pr-1 text-lg text-[#80C41C] transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </Link>
                </div>

                <Link href="/contact" onClick={() => setBranchesOpen(false)} className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-[#F0F8E9] px-4 py-3 text-sm font-bold text-[#477B12] transition-all duration-300 hover:bg-[#80C41C] hover:text-white">
                  Need help choosing a branch? Contact Us <span aria-hidden="true">→</span>
                </Link>
              </div>
            )}
          </div>

          {/* Book Service */}
          <Link
            href="/book-service"
            className="rounded-full bg-[#80C41C] px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#5F9415] hover:shadow-md"
          >
            Book a Service
          </Link>

        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="inline-flex items-center justify-center rounded-lg border border-[#80C41C] px-3 py-2 text-2xl text-white md:hidden"
        >
          {mobileMenuOpen ? "✕" : "☰"}
        </button>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="absolute left-0 right-0 top-full z-50 max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-[#3A3A3A] bg-[#262626] px-6 py-4 shadow-xl md:hidden">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block border-b border-[#3A3A3A] py-3 text-sm font-medium text-white transition-colors hover:text-[#80C41C]"
              >
                {link.name}
              </Link>
            ))}

            <p className="pt-4 pb-2 text-xs font-bold uppercase tracking-wider text-[#80C41C]">
              Laptop Brands
            </p>
            {brands.map((brand) => (
              <Link
                key={brand.name}
                href={brand.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-sm text-white hover:text-[#80C41C]"
              >
                {brand.name}
              </Link>
            ))}

            <p className="pt-4 pb-2 text-xs font-bold uppercase tracking-wider text-[#80C41C]">
              Our Branches
            </p>
            <Link href="/omr" onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm text-white hover:text-[#80C41C]">
              OMR - Thoraipakkam
            </Link>
            <Link href="/ecr" onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm text-white hover:text-[#80C41C]">
              ECR - Neelankarai
            </Link>

            <Link
              href="/book-service"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-4 block rounded-full bg-[#80C41C] px-6 py-3 text-center text-sm font-bold text-white hover:bg-[#5F9415]"
            >
              Book a Service
            </Link>
          </div>
        )}

      </nav>
    </header>
  );
}
