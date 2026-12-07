
import { Link } from "react-router-dom";
import Icon from "../components/Icon.jsx";
import ServiceArt from "../components/ServiceArt.jsx";
import Stepper from "../components/Stepper.jsx";
import CountUp from "../components/CountUp.jsx";
import { SERVICES, AREAS } from "../utils/services.js";

const FEATURES = [
  {
    step: "01",
    icon: "shieldCheck",
    title: "Verified providers",
    text: "Every provider uploads documents and is checked by an admin before taking jobs.",
    accent: "border-fuchsia-500/40 text-fuchsia-300 bg-fuchsia-500/10",
  },
  {
    step: "02",
    icon: "wallet",
    title: "Wallet payments",
    text: "Top up once and pay for any booking in a single tap. No cash handling.",
    accent: "border-pink-500/40 text-pink-300 bg-pink-500/10",
  },
  {
    step: "03",
    icon: "pin",
    title: "Matched by area",
    text: "Requests reach verified providers in your service and your area.",
    accent: "border-purple-500/40 text-purple-300 bg-purple-500/10",
  },
];

export default function Landing() {
  const stats = [
    { value: SERVICES.length, label: "Service categories" },
    { value: AREAS.length, label: "Areas covered" },
    { value: 5, label: "Live tracking stages" },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-zinc-800/90 bg-zinc-950/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5">
          <div className="flex items-center gap-8">
            <span className="font-display text-2xl font-extrabold tracking-tight text-gradient">
              Sahulat
            </span>
            <nav className="hidden items-center gap-6 text-sm text-zinc-400 md:flex">
              <a href="#services" className="transition hover:text-fuchsia-300">Services</a>
              <a href="#how-it-works" className="transition hover:text-fuchsia-300">How it works</a>
              <a href="#get-started" className="transition hover:text-fuchsia-300">Get started</a>
            </nav>
          </div>
          <div className="flex items-center gap-2.5">
            <Link to="/login" className="btn-ghost px-4 py-2 text-sm">Log in</Link>
            <Link to="/register" className="btn px-4 py-2 text-sm">Get started</Link>
          </div>
        </div>
      </header>

      {/* Split Hero + Live Status Panel */}
      <section className="relative overflow-hidden border-b border-zinc-800/80 mesh">
        <span className="animate-drift pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-fuchsia-600/20 blur-3xl" aria-hidden="true" />
        <span className="animate-drift pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-pink-600/15 blur-3xl" aria-hidden="true" />

        <div className="relative mx-auto grid max-w-6xl gap-8 px-4 py-14 lg:grid-cols-12 lg:items-center lg:py-20">
          <div className="animate-rise lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-2xl border border-fuchsia-500/25 bg-zinc-900/80 p-1.5 backdrop-blur">
              {["Live tracking", "Wallet payments", "Verified providers"].map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950/90 px-3 py-1 text-xs font-medium text-fuchsia-300"
                >
                  <Icon name="check" className="h-3.5 w-3.5 text-fuchsia-400" /> {t}
                </span>
              ))}
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
              Everyday services,{" "}
              <span className="text-gradient animate-gradient">one booking away.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              Home services, health appointments, bills and tutoring. Pay from your Sahulat
              wallet and follow every step, live.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/register" className="btn px-6 py-3 text-sm sm:text-base">
                Book a service <Icon name="arrow" className="h-4 w-4" />
              </Link>
              <Link to="/register" className="btn-ghost px-6 py-3 text-sm sm:text-base">
                Offer your services
              </Link>
            </div>
          </div>

          {/* Structured Right Panel */}
          <div className="animate-rise lg:col-span-5" style={{ animationDelay: "120ms" }}>
            <div className="card border-fuchsia-500/30 p-6">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-fuchsia-400">
                    Sample Live Order
                  </p>
                  <p className="mt-0.5 font-display text-lg font-bold text-white">
                    Booking SH-2026-0001
                  </p>
                </div>
                <span className="rounded-full border border-fuchsia-500/30 bg-fuchsia-500/15 px-3 py-1 text-xs font-semibold text-fuchsia-300">
                  In Progress
                </span>
              </div>

              <div className="mt-5 rounded-xl border border-zinc-800/90 bg-zinc-950/75 p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-400">Service & Area</span>
                  <span className="font-semibold text-zinc-100">AC servicing · DHA</span>
                </div>
                <div className="mt-2 flex items-center justify-between text-sm">
                  <span className="text-zinc-400">Payment</span>
                  <span className="font-semibold text-fuchsia-300">Sahulat Wallet</span>
                </div>
              </div>

              <div className="mt-6">
                <Stepper status="In Progress" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid divide-y divide-zinc-800 rounded-2xl border border-zinc-800/90 bg-zinc-900/75 backdrop-blur sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {stats.map((s) => (
            <div key={s.label} className="flex items-center justify-between px-6 py-5 sm:flex-col sm:justify-center sm:text-center">
              <p className="font-display text-3xl font-extrabold text-fuchsia-400 sm:text-4xl">
                <CountUp value={s.value} />
              </p>
              <p className="text-sm text-zinc-400 sm:mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories Grid */}
      <section id="services" className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-col justify-between gap-4 border-b border-zinc-800/80 pb-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-fuchsia-400">
              Categories
            </span>
            <h2 className="mt-1 text-3xl font-extrabold text-white sm:text-4xl">
              Everything in one app
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400">
            Pick a service. A verified provider in your area can accept it within minutes.
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <Link
              key={s.key}
              to="/register"
              className="group card card-lift animate-rise flex flex-col justify-between gap-4 p-4"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="rounded-lg border border-fuchsia-500/25 bg-fuchsia-500/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-fuchsia-300">
                    0{i + 1}
                  </span>
                  <span className="text-xs text-zinc-500">{s.key}</span>
                </div>
                <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950/80">
                  <ServiceArt category={s.key} />
                </div>
                <p className="mt-4 font-display text-xl font-bold text-white transition group-hover:text-fuchsia-300">
                  {s.label}
                </p>
                <p className="mt-1 text-sm text-zinc-400">{s.blurb}</p>
              </div>

              <span className="flex items-center justify-between border-t border-zinc-800/80 pt-3 text-sm font-semibold text-fuchsia-400">
                <span>Book now</span>
                <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Workflow & Features */}
      <section id="how-it-works" className="mx-auto max-w-6xl px-4 pb-16">
        <div className="rounded-3xl border border-zinc-800/90 bg-zinc-900/50 p-6 sm:p-10">
          <div className="max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-fuchsia-400">
              How It Works
            </span>
            <h2 className="mt-1 text-3xl font-extrabold text-white sm:text-4xl">
              Every booking, step by step
            </h2>
            <p className="mt-2.5 text-sm text-zinc-400 sm:text-base">
              From the request to the final receipt, you always know where your booking stands.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {FEATURES.map((f) => (
              <div key={f.title} className="card card-lift flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between">
                  <span className={`grid h-11 w-11 place-items-center rounded-xl border ${f.accent}`}>
                    <Icon name={f.icon} className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs font-semibold text-zinc-500">
                    STEP {f.step}
                  </span>
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-white">{f.title}</p>
                  <p className="mt-1 text-sm text-zinc-400">{f.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section id="get-started" className="mx-auto max-w-6xl px-4 pb-16">
        <div className="relative overflow-hidden rounded-3xl border border-fuchsia-400/25 bg-gradient-to-r from-fuchsia-700 via-pink-600 to-purple-800 px-7 py-10 text-white shadow-[0_24px_60px_-20px_rgba(217,70,239,0.45)] animate-gradient sm:px-12">
          <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h2 className="text-3xl font-extrabold sm:text-4xl">Ready when you are.</h2>
              <p className="mt-2 max-w-md text-sm text-fuchsia-100/90 sm:text-base">
                Create a free account and book your first service in under two minutes.
              </p>
            </div>
            <Link to="/register" className="btn-gold shrink-0 px-7 py-3 text-sm sm:text-base">
              Create free account <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800/90 bg-zinc-950 py-7">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-sm text-zinc-500 sm:flex-row">
          <span className="font-display font-bold text-zinc-300">Sahulat</span>
          <span>Everyday services, made simple.</span>
        </div>
      </footer>
    </div>
  );
}