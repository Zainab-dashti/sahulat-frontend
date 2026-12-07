
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext.jsx";
import { errorMessage } from "../api/client.js";
import { homeFor } from "../utils/roles.js";
import Icon from "../components/Icon.jsx";
import ServiceBadge from "../components/ServiceBadge.jsx";
import { SERVICES, AREAS } from "../utils/services.js";
import { btn, errorText, input, label } from "../utils/ui.js";

const ROLES = [
  { value: "customer", title: "I need services", desc: "Book and track services", icon: "user", grad: "from-fuchsia-500 to-pink-600" },
  { value: "provider", title: "I provide services", desc: "Take jobs and earn", icon: "briefcase", grad: "from-purple-600 to-fuchsia-600" },
];

export default function Register() {
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, watch, formState: { isSubmitting } } = useForm({
    defaultValues: { role: "customer", area: "DHA", category: "Home Services" },
  });
  const role = watch("role");
  const selectedArea = watch("area");
  const selectedCategory = watch("category");
  const [error, setError] = useState("");

  const onSubmit = async (values) => {
    setError("");
    try {
      const user = await signUp(values);
      navigate(homeFor(user.role), { replace: true });
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  return (
    <div className="grid min-h-screen bg-zinc-950 text-zinc-100 lg:grid-cols-12">
      {/* Left Info & Live Profile Summary Panel */}
      <aside className="relative hidden overflow-hidden border-r border-fuchsia-500/20 bg-gradient-to-br from-zinc-950 via-fuchsia-950/60 to-zinc-950 p-10 lg:col-span-5 lg:flex lg:flex-col lg:justify-between xl:p-12">
        <span className="animate-drift pointer-events-none absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-fuchsia-600/20 blur-3xl" aria-hidden="true" />
        <span className="animate-drift pointer-events-none absolute -right-20 top-12 h-72 w-72 rounded-full bg-pink-600/15 blur-3xl" aria-hidden="true" />

        <div className="relative flex items-center justify-between">
          <Link to="/" className="font-display text-2xl font-extrabold tracking-tight text-gradient">
            Sahulat
          </Link>
          <span className="rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-3 py-1 text-xs font-medium text-fuchsia-300">
            Quick Onboarding
          </span>
        </div>

        <div className="relative my-auto space-y-6 py-6">
          <div>
            <h2 className="text-4xl font-extrabold leading-tight text-white">
              Start in{" "}
              <span className="text-gradient animate-gradient">under two minutes.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Select your role and area to unlock local matching, live booking updates, and instant wallet checkout.
            </p>
          </div>

          <div className="rounded-2xl border border-fuchsia-500/25 bg-zinc-900/80 p-5 backdrop-blur">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-fuchsia-400">
                Selected Setup
              </span>
              <span className="rounded-md bg-fuchsia-500/15 px-2.5 py-0.5 text-xs font-semibold capitalize text-fuchsia-300">
                {role}
              </span>
            </div>
            <div className="mt-4 space-y-2.5 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-zinc-400">Area</span>
                <span className="font-semibold text-zinc-100">{selectedArea || "DHA"}</span>
              </div>
              {role === "provider" && (
                <div className="flex items-center justify-between">
                  <span className="text-zinc-400">Service</span>
                  <span className="font-semibold text-fuchsia-300">{selectedCategory}</span>
                </div>
              )}
            </div>
          </div>

          <ul className="space-y-2.5 text-sm text-zinc-300">
            <li className="flex items-center gap-2.5">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-fuchsia-500/15 text-fuchsia-400">
                <Icon name="check" className="h-3.5 w-3.5" />
              </span>
              <span>Area-matched requests with live status stages</span>
            </li>
            <li className="flex items-center gap-2.5">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-fuchsia-500/15 text-fuchsia-400">
                <Icon name="check" className="h-3.5 w-3.5" />
              </span>
              <span>Built-in wallet for fast cashless payments</span>
            </li>
          </ul>
        </div>

        <p className="relative text-xs text-zinc-500">Sahulat · Everyday services, made simple.</p>
      </aside>

      {/* Right Form Column */}
      <div className="relative flex flex-col justify-between overflow-hidden px-4 py-6 mesh sm:px-6 lg:col-span-7 lg:px-10">
        <div className="mx-auto flex w-full max-w-xl items-center justify-between">
          <Link to="/" className="font-display text-2xl font-extrabold tracking-tight text-gradient lg:hidden">
            Sahulat
          </Link>
          <Link to="/login" className="ml-auto text-xs font-medium text-zinc-400 transition hover:text-fuchsia-300">
            Already registered? Log in →
          </Link>
        </div>

        <div className="mx-auto my-auto w-full max-w-xl py-6">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="animate-rise card relative space-y-6 border-fuchsia-500/25 p-6 shadow-[0_30px_60px_-25px_rgba(217,70,239,0.35)] sm:p-8"
          >
            <div className="border-b border-zinc-800 pb-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-fuchsia-400">
                New Account
              </span>
              <h1 className="mt-1 text-3xl font-bold text-white">Create your account</h1>
              <p className="mt-1 text-sm text-zinc-400">Choose how you will use Sahulat.</p>
            </div>

            {/* Role Selection */}
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Account Type
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {ROLES.map((r) => {
                  const active = role === r.value;
                  return (
                    <label
                      key={r.value}
                      className={`card-lift cursor-pointer rounded-2xl border p-4 transition duration-300 ${
                        active
                          ? "border-fuchsia-500 bg-gradient-to-br from-fuchsia-950/80 via-zinc-900 to-zinc-900 shadow-[0_0_25px_-6px_rgba(217,70,239,0.5)]"
                          : "border-zinc-800 bg-zinc-950/70 hover:border-zinc-700"
                      }`}
                    >
                      <input type="radio" value={r.value} className="sr-only" {...register("role")} />
                      <div className="flex items-center justify-between">
                        <span className={`grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br text-white shadow-md ${r.grad}`}>
                          <Icon name={r.icon} className="h-5 w-5" />
                        </span>
                        <span
                          className={`h-2.5 w-2.5 rounded-full transition ${
                            active ? "bg-fuchsia-400 shadow-[0_0_10px_rgba(232,121,249,0.9)]" : "bg-zinc-700"
                          }`}
                        />
                      </div>
                      <p className="mt-3 font-semibold text-white">{r.title}</p>
                      <p className="mt-0.5 text-xs text-zinc-400">{r.desc}</p>
                    </label>
                  );
                })}
              </div>
            </div>

            {error && (
              <p className={`${errorText} rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-sm text-rose-300`}>
                {error}
              </p>
            )}

            {/* Account & Area Fields */}
            <div className="grid gap-4 rounded-2xl border border-zinc-800/90 bg-zinc-950/60 p-4 sm:grid-cols-2 sm:p-5">
              <div className="sm:col-span-2">
                <label className={`${label} text-zinc-300`}>Full name</label>
                <input
                  className={`${input} border-zinc-700 bg-zinc-900 text-zinc-100 placeholder:text-zinc-500 focus:border-fuchsia-500 focus:ring-fuchsia-500/20`}
                  placeholder="Your name"
                  {...register("name", { required: true })}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={`${label} text-zinc-300`}>Email</label>
                <input
                  className={`${input} border-zinc-700 bg-zinc-900 text-zinc-100 placeholder:text-zinc-500 focus:border-fuchsia-500 focus:ring-fuchsia-500/20`}
                  type="email"
                  placeholder="you@example.com"
                  {...register("email", { required: true })}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={`${label} text-zinc-300`}>Password</label>
                <input
                  className={`${input} border-zinc-700 bg-zinc-900 text-zinc-100 placeholder:text-zinc-500 focus:border-fuchsia-500 focus:ring-fuchsia-500/20`}
                  type="password"
                  placeholder="At least 8 characters"
                  {...register("password", { required: true, minLength: 8 })}
                />
              </div>
              <div className={role === "provider" ? "" : "sm:col-span-2"}>
                <label className={`${label} text-zinc-300`}>Area</label>
                <select
                  className={`${input} border-zinc-700 bg-zinc-900 text-zinc-100 focus:border-fuchsia-500 focus:ring-fuchsia-500/20`}
                  {...register("area")}
                >
                  {AREAS.map((a) => <option key={a} value={a}>{a}</option>)}
                </select>
              </div>
              {role === "provider" && (
                <div className="animate-rise">
                  <label className={`${label} text-zinc-300`}>Service</label>
                  <select
                    className={`${input} border-zinc-700 bg-zinc-900 text-zinc-100 focus:border-fuchsia-500 focus:ring-fuchsia-500/20`}
                    {...register("category", { required: true })}
                  >
                    {SERVICES.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
                  </select>
                </div>
              )}
            </div>

            {role === "provider" && (
              <div className="animate-rise flex items-center gap-3 rounded-xl border border-fuchsia-500/25 bg-fuchsia-950/40 p-3.5 text-sm text-zinc-300">
                <ServiceBadge category={selectedCategory} size="h-9 w-9" />
                <span>An admin will verify your account before requests appear.</span>
              </div>
            )}

            <button
              className={`${btn} w-full bg-gradient-to-r from-fuchsia-600 to-pink-600 py-3 text-white hover:brightness-110`}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Creating account..." : "Create account"}
            </button>

            <p className="border-t border-zinc-800 pt-4 text-center text-sm text-zinc-400">
              Already have an account?{" "}
              <Link to="/login" className="font-semibold text-fuchsia-400 hover:text-fuchsia-300 hover:underline">
                Log in
              </Link>
            </p>
          </form>
        </div>

        <div className="h-2" />
      </div>
    </div>
  );
}