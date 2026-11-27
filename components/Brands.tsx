
import Image from "next/image";
import Link from "next/link";

const brands = [
  {
    name: "Dell",
    logo: "/dell.png",
    href: "/brands/dell",
  },
  {
    name: "HP",
    logo: "/hp.png",
    href: "/brands/hp",
  },
  {
    name: "Lenovo",
    logo: "/lenovo.png",
    href: "/brands/lenovo",
  },
  {
    name: "ASUS",
    logo: "/asus.png",
    href: "/brands/asus",
  },
  {
    name: "Acer",
    logo: "/acer.png",
    href: "/brands/acer",
  },
];

export default function Brands() {
  return (
    <section className="bg-[#F4F5F4] px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#5F9415]">
            BRANDS WE SERVICE
          </p>

          <h1 className="mt-3 text-3xl font-extrabold text-[#262626] sm:text-4xl">
            We Service All Major Laptop Brands
          </h1>

          <p className="mt-4 leading-7 text-[#858585]">
            Our experienced technicians provide professional laptop repair
            and service for popular brands and models.
          </p>
        </div>

        {/* Brand Cards */}
        <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
          {brands.map((brand) => (
            <Link
              key={brand.name}
              href={brand.href}
              className="group flex min-h-[190px] flex-col items-center justify-center rounded-2xl border border-[#E3E5E3] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#80C41C] hover:shadow-xl"
            >
              {/* Logo Container */}
              <div className="flex h-20 w-28 items-center justify-center rounded-xl bg-[#F4F5F4] p-3 transition duration-300 group-hover:bg-[#F0F8E9]">
                <Image
                  src={brand.logo}
                  alt={`${brand.name} laptop logo`}
                  width={110}
                  height={70}
                  className="max-h-16 w-auto object-contain"
                />
              </div>

              {/* Brand Name */}
              <h3 className="mt-5 text-base font-bold text-[#262626] transition-colors group-hover:text-[#5F9415]">
                {brand.name}
              </h3>

              <p className="mt-1 text-xs font-medium text-[#858585]">
                Laptop Service
              </p>
            </Link>
          ))}
        </div>

        {/* Bottom Text */}
        <div className="mt-10 text-center">
          <p className="text-sm text-[#858585]">
            Don&apos;t see your brand?
            <span className="ml-1 font-semibold text-[#5F9415]">
              Contact us â€” we may still be able to help.
            </span>
          </p>
        </div>

      </div>
    </section>
  );
}
