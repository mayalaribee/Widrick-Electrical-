npm install lucide-react
  import {
  BatteryCharging,
  Cable,
  Wrench,
  Zap,
  Settings,
  Clock,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
@tailwind base;
@tailwind components;
@tailwind utilities;

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
}
const services = [
  {
    title: "Batteries",
    icon: BatteryCharging,
    description:
      "We stock batteries for cars, trucks, ATVs, snowmobiles, UTVs, boats, and emergency lighting systems, including starting batteries, deep cycle, sealed lead acid, and AGM batteries.",
  },
  {
    title: "Hydraulic Hoses",
    icon: Cable,
    description:
      "We custom-build and repair hydraulic hoses with quick turnaround and dependable quality. We stock high-pressure hose from 1/4 inch to 1 1/2 inch, up to 6-wire 6000 PSI hose.",
  },
  {
    title: "Adapters & Fittings",
    icon: Settings,
    description:
      "Our inventory includes Pipe, JIC, BSP, Metric, ORFS, and ORB threads in male and female options, available in straight, 45-degree, and 90-degree angles.",
  },
  {
    title: "Starter & Alternator Repair",
    icon: Wrench,
    description:
      "We provide starter repair services and stock starters and alternators for many different pieces of equipment.",
  },
  {
    title: "Generator Repair",
    icon: Zap,
    description:
      "We repair generators for old farm tractors and equipment, including 6, 12, and 24 volt systems with both positive and negative ground.",
  },
  {
    title: "Electric Motors",
    icon: Zap,
    description:
      "We stock several DC motor options for equipment such as plows and golf carts.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <h1 className="text-xl font-bold tracking-tight">
            Widrick Electrical
          </h1>

          <div className="hidden gap-8 text-sm text-slate-300 md:flex">
            <a href="#services" className="hover:text-blue-400">
              Services
            </a>
            <a href="#about" className="hover:text-blue-400">
              About
            </a>
            <a href="#contact" className="hover:text-blue-400">
              Contact
            </a>
          </div>
        </div>
      </nav>

      <section className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#1d4ed8,transparent_35%),radial-gradient(circle_at_bottom_left,#0f766e,transparent_30%)] opacity-40" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
              Dependable Electrical Services
            </p>

            <h2 className="mb-6 text-5xl font-bold leading-tight md:text-7xl">
              Powering your equipment, farm, and home.
            </h2>

            <p className="mb-8 max-w-xl text-lg leading-8 text-slate-300">
              Widrick Electrical provides reliable service, repairs, batteries,
              hydraulic hoses, fittings, generators, starters, alternators, and
              electric motors.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="#services"
                className="rounded-xl bg-blue-500 px-8 py-4 text-center font-semibold text-white transition hover:bg-blue-400"
              >
                View Services
              </a>

              <a
                href="#contact"
                className="rounded-xl border border-white/20 px-8 py-4 text-center font-semibold text-white transition hover:bg-white/10"
              >
                Contact Us
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/10 p-8 shadow-2xl backdrop-blur">
            <h3 className="mb-6 text-2xl font-bold">What We Offer</h3>

            <div className="space-y-4">
              {[
                "Battery sales",
                "Hydraulic hose repair",
                "Adapters and fittings",
                "Starter repair",
                "Alternator service",
                "Generator repair",
                "DC electric motors",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl bg-slate-900/70 p-4"
                >
                  <div className="h-3 w-3 rounded-full bg-blue-400" />
                  <span className="text-slate-200">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="bg-white px-6 py-24 text-slate-950">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-blue-600">
            Our Mission
          </p>

          <h2 className="mb-8 text-4xl font-bold md:text-5xl">
            Dependable service built to last.
          </h2>

          <p className="text-lg leading-9 text-slate-700">
            Here at Widrick Electrical, we strive to provide for our customers’
            needs in a timely manner and offer dependable services that can be
            relied upon for years to come. We serve a wide range of customers,
            including construction, agriculture, and everyday homeowners.
          </p>
        </div>
      </section>

      <section id="services" className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-blue-400">
              Services
            </p>

            <h2 className="text-4xl font-bold md:text-5xl">
              Parts, repairs, and custom solutions.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  className="rounded-3xl border border-white/10 bg-white/5 p-8 transition hover:-translate-y-1 hover:bg-white/10"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500">
                    <Icon className="h-7 w-7" />
                  </div>

                  <h3 className="mb-4 text-2xl font-bold">{service.title}</h3>

                  <p className="leading-7 text-slate-300">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-blue-600 px-6 py-20">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
          <div className="rounded-3xl bg-white/10 p-8">
            <Clock className="mb-4 h-8 w-8" />
            <h3 className="mb-2 text-2xl font-bold">Hours</h3>
            <p className="text-blue-50">Monday–Friday</p>
            <p className="text-blue-50">8:00 AM – 4:00 PM</p>
          </div>

          <div className="rounded-3xl bg-white/10 p-8">
            <Phone className="mb-4 h-8 w-8" />
            <h3 className="mb-2 text-2xl font-bold">Phone</h3>
            <p className="text-blue-50">Replace with phone number</p>
          </div>

          <div className="rounded-3xl bg-white/10 p-8">
            <MapPin className="mb-4 h-8 w-8" />
            <h3 className="mb-2 text-2xl font-bold">Location</h3>
            <p className="text-blue-50">Replace with business address</p>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-white px-6 py-24 text-slate-950">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-blue-600">
              Contact
            </p>

            <h2 className="mb-6 text-4xl font-bold md:text-5xl">
              Need parts or repairs?
            </h2>

            <p className="mb-8 text-lg leading-8 text-slate-700">
              Reach out to Widrick Electrical for batteries, hydraulic hoses,
              fittings, starters, alternators, generator repair, and electric
              motors.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-slate-700">
                <Phone className="h-5 w-5 text-blue-600" />
                <span>Replace with phone number</span>
              </div>

              <div className="flex items-center gap-3 text-slate-700">
                <Mail className="h-5 w-5 text-blue-600" />
                <span>Replace with email address</span>
              </div>

              <div className="flex items-center gap-3 text-slate-700">
                <MapPin className="h-5 w-5 text-blue-600" />
                <span>Replace with business address</span>
              </div>
            </div>
          </div>

          <form className="rounded-3xl bg-slate-100 p-8">
            <div className="mb-5">
              <label className="mb-2 block font-semibold">Name</label>
              <input
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                placeholder="Your name"
              />
            </div>

            <div className="mb-5">
              <label className="mb-2 block font-semibold">Email</label>
              <input
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                placeholder="your@email.com"
              />
            </div>

            <div className="mb-5">
              <label className="mb-2 block font-semibold">Message</label>
              <textarea
                className="h-32 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                placeholder="How can we help?"
              />
            </div>

            <button
              type="button"
              className="w-full rounded-xl bg-blue-600 px-6 py-4 font-bold text-white transition hover:bg-blue-500"
            >
              Send Message
            </button>

            <p className="mt-4 text-sm text-slate-500">
              This form is visual only. Connect it to email or a backend before
              launch.
            </p>
          </form>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-slate-400">
        <p>© {new Date().getFullYear()} Widrick Electrical. All rights reserved.</p>
      </footer>
    </main>
  );
}
