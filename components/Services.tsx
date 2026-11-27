import {
  Monitor,
  Battery,
  Cpu,
  Keyboard,
  Database,
  Fan,
  Laptop,
  Wrench,
  Plug,
  HardDrive,
  Volume2,
  Wifi,
  Check,
} from "lucide-react";

const services = [
  {
    icon: Monitor,
    title: "Screen Replacement",
    description:
      "Laptop screen replacement for cracked, damaged, dim, flickering, blank, touch and non-touch displays across all major brands.",
  },
  {
    icon: Battery,
    title: "Battery Replacement",
    description:
      "Battery inspection and replacement for major laptop brands. Battery health is tested after fitting to ensure reliable performance.",
  },
  {
    icon: Cpu,
    title: "Chip-Level Motherboard Repair",
    description:
      "Component-level diagnosis and repair for no power, charging failure, random shutdowns and other motherboard-related issues.",
  },
  {
    icon: Keyboard,
    title: "Keyboard & Touchpad",
    description:
      "Keyboard and touchpad replacement for all major laptop brands, including support for liquid-damaged keyboards.",
  },
  {
    icon: Database,
    title: "Data Recovery",
    description:
      "Professional data recovery support for failed HDDs, SSD failures, deleted files and corrupted operating systems.",
  },
  {
    icon: Fan,
    title: "Overheating & Cleaning",
    description:
      "Deep laptop cleaning, fan cleaning, thermal paste replacement and heat-sink servicing to help reduce overheating.",
  },
  {
    icon: Laptop,
    title: "OS & Software Support",
    description:
      "Windows installation, virus removal, driver updates, software troubleshooting and laptop performance optimisation.",
  },
  {
    icon: Wrench,
    title: "Hinge & Body Repair",
    description:
      "Laptop hinge and body repair for major brands, helping prevent further damage to the screen and laptop frame.",
  },
  {
    icon: Plug,
    title: "Charging Port Repair",
    description:
      "Diagnosis and repair of loose, damaged or faulty laptop charging ports and DC power connectors.",
  },
  {
    icon: HardDrive,
    title: "RAM & SSD Upgrade",
    description:
      "Laptop memory and storage upgrades to improve boot time, multitasking and overall system performance.",
  },
  {
    icon: Volume2,
    title: "Speaker & Audio Repair",
    description:
      "Diagnosis and repair of laptop speaker problems, distorted sound, microphone faults and audio issues.",
  },
  {
    icon: Wifi,
    title: "Wi-Fi & Connectivity",
    description:
      "Troubleshooting Wi-Fi, Bluetooth, network adapter and connectivity issues affecting your laptop.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="bg-[#F4F5F4] px-6 py-20 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#5F9415]">
            OUR SERVICES
          </p>

          <h1 className="mt-3 text-3xl font-extrabold text-[#262626] sm:text-4xl">
            Complete Laptop Repair Services in Chennai
          </h1>

          <p className="mt-4 leading-7 text-[#858585]">
            All repairs are carried out at our workshop with quality parts
            and a 30-day service warranty. Get a free diagnosis for your
            laptop, with the repair cost confirmed before work begins.
          </p>
        </div>

        {/* Service Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="group rounded-2xl border border-[#E3E5E3] bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#80C41C] hover:shadow-xl"
              >
                {/* Icon */}
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F0F8E9] text-[#5F9415] transition duration-300 group-hover:bg-[#E5F2D7]">
                  <Icon
                    className="h-7 w-7"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </div>

                {/* Title */}
                <h3 className="mt-5 text-xl font-bold leading-7 text-[#262626]">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="mt-3 text-sm leading-6 text-[#858585]">
                  {service.description}
                </p>

                {/* Service Available */}
                <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-[#5F9415]">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F0F8E9]">
                    <Check className="h-3 w-3" strokeWidth={2.5} />
                  </span>
                  Service Available
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <a
            href="/book-service"
            className="inline-block rounded-full bg-[#80C41C] px-8 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#5F9415] hover:shadow-lg"
          >
            Book a Service
          </a>
        </div>
      </div>
    </section>
  );
}
