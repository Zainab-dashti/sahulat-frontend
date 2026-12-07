

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext.jsx";
import { errorMessage } from "../api/client.js";
import { homeFor } from "../utils/roles.js";
import Icon from "../components/Icon.jsx";
import HeroArt from "../components/HeroArt.jsx";
import { input, btn, errorText, label } from "../utils/ui.js";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { isSubmitting } } = useForm();
  const [error, setError] = useState("");

  const onSubmit = async (values) => {
    setError("");
    try {
      const user = await login(values.email, values.password);
      navigate(homeFor(user.role), { replace: true });
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-zinc-950 px-4 py-6 text-zinc-100 mesh sm:px-6">
      <span className="animate-drift pointer-events-none absolute -left-24 top-12 h-80 w-80 rounded-full bg-fuchsia-600/20 blur-3xl" aria-hidden="true" />
      <span className="animate-drift pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-pink-600/15 blur-3xl" aria-hidden="true" />

      {/* Top Navigation */}
      <header className="relative mx-auto flex w-full max-w-5xl items-center justify-between">
        <Link to="/" className="font-display text-2xl font-extrabold tracking-tight text-gradient">
          Sahulat
        </Link>
        <div className="flex items-center gap-3">
          <Link to="/" className="text-xs font-medium text-zinc-400 transition hover:text-fuchsia-300">
            ← Home
          </Link>
          <Link to="/register" className="btn-ghost px-4 py-1.5 text-xs">
            Create account
          </Link>
        </div>
      </header>

      {/* Main Content Grid */}
      <main className="relative mx-auto my-auto grid w-full max-w-5xl items-center gap-8 py-8 lg:grid-cols-12">
        {/* Login Form Card */}
        <div className="lg:col-span-6">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="animate-rise card border-fuchsia-500/25 p-7 shadow-[0_30px_60px_-25px_rgba(217,70,239,0.35)] sm:p-8"
          >
            <div className="border-b border-zinc-800 pb-4">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-3 py-0.5 text-xs font-semibold text-fuchsia-300">
                Member Portal
              </span>
              <h1 className="mt-3 text-3xl font-extrabold text-white">Welcome back</h1>
              <p className="mt-1 text-sm text-zinc-400">Log in to manage your bookings and wallet.</p>
            </div>

            {error && (
              <p className={`${errorText} mt-5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-sm text-rose-300`}>
                {error}
              </p>
            )}

            <div className="mt-5 space-y-4">
              <div>
                <label className={`${label} text-zinc-300`}>Email</label>
                <input
                  className={`${input} border-zinc-700 bg-zinc-950/90 text-zinc-100 placeholder:text-zinc-500 focus:border-fuchsia-500 focus:ring-fuchsia-500/20`}
                  type="email"
                  placeholder="you@example.com"
                  {...register("email", { required: true })}
                />
              </div>

              <div>
                <label className={`${label} text-zinc-300`}>Password</label>
                <input
                  className={`${input} border-zinc-700 bg-zinc-950/90 text-zinc-100 placeholder:text-zinc-500 focus:border-fuchsia-500 focus:ring-fuchsia-500/20`}
                  type="password"
                  placeholder="Password"
                  {...register("password", { required: true })}
                />
              </div>
            </div>

            <button
              className={`${btn} mt-6 w-full bg-gradient-to-r from-fuchsia-600 to-pink-600 py-3 text-white hover:brightness-110`}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Logging in..." : "Log in"}
            </button>

            <p className="mt-5 border-t border-zinc-800 pt-4 text-center text-sm text-zinc-400">
              New here?{" "}
              <Link to="/register" className="font-semibold text-fuchsia-400 hover:text-fuchsia-300 hover:underline">
                Create an account
              </Link>
            </p>
          </form>
        </div>

        {/* Right Visual & Highlights Card */}
        <div className="hidden space-y-4 lg:col-span-6 lg:block">
          <div className="card border-zinc-800/90 bg-zinc-900/75 p-5">
            <div className="overflow-hidden rounded-2xl border border-fuchsia-500/20 bg-zinc-950/80 p-3">
              <HeroArt />
            </div>
            <h2 className="mt-5 font-display text-2xl font-bold text-white">
              Your services, <span className="text-gradient">all in one place.</span>
            </h2>
            <div className="mt-4 grid grid-cols-3 gap-2.5 text-xs text-zinc-300">
              <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-3">
                <Icon name="clock" className="h-4 w-4 text-fuchsia-400" />
                <p className="mt-2 font-semibold text-white">Live tracking</p>
                <p className="mt-0.5 text-zinc-500">Every step</p>
              </div>
              <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-3">
                <Icon name="wallet" className="h-4 w-4 text-fuchsia-400" />
                <p className="mt-2 font-semibold text-white">One-tap pay</p>
                <p className="mt-0.5 text-zinc-500">From wallet</p>
              </div>
              <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-3">
                <Icon name="shieldCheck" className="h-4 w-4 text-fuchsia-400" />
                <p className="mt-2 font-semibold text-white">Verified</p>
                <p className="mt-0.5 text-zinc-500">Providers</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative mx-auto w-full max-w-5xl text-center text-xs text-zinc-500">
        Sahulat · Everyday services, made simple.
      </footer>
    </div>
  );
}