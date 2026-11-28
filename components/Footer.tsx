
import Image from "next/image";
import Link from "next/link";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/#services" },
  { name: "Brands", href: "/#brands" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/#contact" },
];

const serviceLinks = [
  { name: "Laptop Repair", href: "/#services" },
  { name: "Screen Replacement", href: "/#services" },
  { name: "Battery Replacement", href: "/#services" },
  { name: "Motherboard Repair", href: "/#services" },
  { name: "SSD & RAM Upgrade", href: "/#services" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-[#26382B] via-[#1F3025] to-[#17271D] text-white">

      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#80C41C]/10 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 left-1/4 h-80 w-80 rounded-full bg-[#A5D66A]/10 blur-[100px]" />

      {/* Main Footer */}
      <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link href="/" className="inline-block transition duration-300 hover:scale-[1.03]">
              <Image
                src="/logo.png"
                alt="iFlow Systems Laptop Service Center Chennai"
                width={190}
                height={60}
                className="h-auto w-[180px] object-contain"
              />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-[#C3CEC0]">
              iFlow Systems provides professional laptop repair and service
              solutions in Chennai, including screen replacement, battery
              replacement, motherboard repair, data recovery and laptop
              upgrades.
            </p>

            {/* WhatsApp */}
            <div className="mt-6">
              <a
                href="https://wa.me/917824000011"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact iFlow Systems on WhatsApp"
                className="inline-flex items-center gap-2 rounded-full border border-[#A5D66A]/30 bg-[#80C41C] px-6 py-3 text-sm font-bold text-[#1F3025] shadow-lg shadow-[#80C41C]/10 transition duration-300 hover:-translate-y-1 hover:bg-[#A5D66A] hover:shadow-xl hover:shadow-[#80C41C]/20"
              >
                ðŸ’¬ WhatsApp Us
              </a>
<a
                href="https://wa.me/919941136404"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact iFlow Systems on WhatsApp"
                className="inline-flex items-center gap-2 rounded-full border border-[#A5D66A]/30 bg-[#80C41C] px-6 py-3 text-sm font-bold text-[#1F3025] shadow-lg shadow-[#80C41C]/10 transition duration-300 hover:-translate-y-1 hover:bg-[#A5D66A] hover:shadow-xl hover:shadow-[#80C41C]/20"
              >
                ðŸ’¬ WhatsApp Us
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white">
              Quick Links
              <span className="mt-2 block h-1 w-10 rounded-full bg-[#80C41C]" />
            </h3>

            <ul className="mt-6 space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="inline-block text-sm text-[#C3CEC0] transition duration-300 hover:translate-x-1 hover:text-[#A5D66A]"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold text-white">
              Our Services
              <span className="mt-2 block h-1 w-10 rounded-full bg-[#80C41C]" />
            </h3>

            <ul className="mt-6 space-y-4">
              {serviceLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="inline-block text-sm text-[#C3CEC0] transition duration-300 hover:translate-x-1 hover:text-[#A5D66A]"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold text-white">
              Contact Us
              <span className="mt-2 block h-1 w-10 rounded-full bg-[#80C41C]" />
            </h3>

            <div className="mt-6 space-y-6">

              {/* Location */}
              <div className="flex gap-3">
                <span className="text-lg text-[#A5D66A]">ðŸ“</span>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#A5D66A]">
                    Service Locations
                  </p>

                  <p className="mt-2 text-sm leading-6 text-[#C3CEC0]">
                    OMR â€“ Thoraipakkam
                    <br />
                    ECR â€“ Neelankarai
                    <br />
                    Chennai, Tamil Nadu
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-3">
                <span className="text-lg text-[#A5D66A]">ðŸ“ž</span>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#A5D66A]">
                    Phone
                  </p>

                  <a
                    href="tel:+917824000011"
                    className="mt-2 block text-sm text-[#C3CEC0] transition hover:text-white"
                  >
                    +91 78240 00011
                  </a>
<a
                    href="tel:+919941136404"
                    className="mt-2 block text-sm text-[#C3CEC0] transition hover:text-white"
                  >
                    +91 99411 36404
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex gap-3">
                <span className="text-lg text-[#A5D66A]">ðŸ’¬</span>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#A5D66A]">
                    WhatsApp
                  </p>

                  <a
                    href="https://wa.me/917824000011"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 block text-sm text-[#C3CEC0] transition hover:text-white"
                  >
                    Chat with our team
                  </a>
<a
                    href="https://wa.me/919941136404"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 block text-sm text-[#C3CEC0] transition hover:text-white"
                  >
                    Chat with our team
                  </a>
                </div>
              </div>

            </div>

            {/* CTA */}
            <div className="mt-8">
              <Link
                href="/book-service"
                className="inline-flex items-center justify-center rounded-full border border-[#A5D66A]/40 bg-gradient-to-r from-[#80C41C] to-[#A5D66A] px-7 py-3.5 text-sm font-extrabold text-[#1F3025] shadow-lg shadow-[#80C41C]/15 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#80C41C]/25"
              >
                Book a Service <span className="ml-2">â†’</span>
              </Link>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative border-t border-[#A5D66A]/20 bg-[#17271D]/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-5 text-center sm:flex-row sm:text-left lg:px-8">

          <p className="text-xs text-[#AEBBAA]">
            Â© {new Date().getFullYear()} iFlow Systems. All rights reserved.
          </p>

          <p className="text-xs text-[#AEBBAA]">
            Professional Laptop Service Center in Chennai
          </p>

        </div>
      </div>

    </footer>
  );
}
