

import { useState } from "react";
import { Link } from "react-router-dom";
import api, { errorMessage } from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";
import usePolling from "../hooks/usePolling.js";
import Icon from "../components/Icon.jsx";
import ServiceBadge from "../components/ServiceBadge.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import Skeleton from "../components/Skeleton.jsx";
import { BOOKING_STATUSES } from "../utils/roles.js";
import { STATUS_ORDER, serviceFor } from "../utils/services.js";
import { errorText, input } from "../utils/ui.js";

const progressOf = (status) =>
  status === "Cancelled" ? 0 : ((STATUS_ORDER.indexOf(status) + 1) / STATUS_ORDER.length) * 100;

export default function Bookings() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [loaded, setLoaded] = useState(false);

  const load = async () => {
    try {
      const params = user.role === "admin" && status ? { status } : {};
      const { data } = await api.get("/bookings", { params });
      setItems(data);
      setError("");
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoaded(true);
    }
  };

  usePolling(load, 10000, [status]);

  const shown = items.filter((b) => b.trackingNumber.toLowerCase().includes(search.trim().toLowerCase()));
  const title = user.role === "provider" ? "My jobs" : user.role === "admin" ? "All bookings" : "My bookings";

  return (
    <div className="min-h-screen bg-zinc-950 px-4 py-8 text-zinc-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-7">
        {/* Page Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-800/90 pb-6">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-semibold uppercase tracking-widest text-fuchsia-400">
                Activity Feed
              </span>
              {loaded && (
                <span className="rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-2.5 py-0.5 font-mono text-xs text-fuchsia-300">
                  {shown.length}
                </span>
              )}
            </div>
            <h1 className="mt-1 text-3xl font-extrabold text-white sm:text-4xl">{title}</h1>
            <p className="mt-1.5 text-sm text-zinc-400">Live status for every booking appears here.</p>
          </div>

          {user.role === "customer" && (
            <Link to="/bookings/new" className="btn bg-gradient-to-r from-fuchsia-600 to-pink-600 text-white">
              <Icon name="plus" className="h-4 w-4" /> New booking
            </Link>
          )}
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-zinc-800/90 bg-zinc-900/70 p-3 backdrop-blur">
          <div className="relative min-w-[240px] flex-1 sm:max-w-sm">
            <Icon name="list" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-fuchsia-400" />
            <input
              className={`${input} border-zinc-700 bg-zinc-950 pl-10 text-zinc-100 placeholder:text-zinc-500 focus:border-fuchsia-500 focus:ring-fuchsia-500/20`}
              placeholder="Tracking number, e.g. SH-2026-0001"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {user.role === "admin" && (
            <select
              className={`${input} max-w-xs border-zinc-700 bg-zinc-950 text-zinc-100 focus:border-fuchsia-500 focus:ring-fuchsia-500/20`}
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="">All statuses</option>
              {BOOKING_STATUSES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          )}
        </div>

        {error && <p className={errorText}>{error}</p>}

        {/* Loading Skeletons */}
        {!loaded && (
          <div className="grid gap-5 md:grid-cols-2">
            {[0, 1].map((i) => (
              <div key={i} className="card space-y-4 border-zinc-800 bg-zinc-900/80">
                <Skeleton className="h-6 w-1/2 bg-zinc-800" />
                <Skeleton className="h-4 w-1/3 bg-zinc-800" />
                <Skeleton className="h-2 w-full bg-zinc-800" />
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {loaded && shown.length === 0 && (
          <div className="card animate-rise flex flex-col items-center border-fuchsia-500/20 bg-gradient-to-br from-zinc-900 via-zinc-900 to-fuchsia-950/30 py-14 text-center">
            <span className="animate-float grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-fuchsia-600 to-pink-600 text-white shadow-[0_12px_30px_-8px_rgba(217,70,239,0.65)]">
              <Icon name="list" className="h-7 w-7" />
            </span>
            <p className="mt-5 font-display text-2xl font-bold text-white">No bookings yet</p>
            <p className="mt-1 max-w-sm text-sm text-zinc-400">
              Create your first booking and track its status here.
            </p>
            {user.role === "customer" && (
              <Link to="/bookings/new" className="btn mt-6 bg-gradient-to-r from-fuchsia-600 to-pink-600 text-white">
                Book a service
              </Link>
            )}
          </div>
        )}

        {/* Bookings Grid */}
        <div className="grid gap-5 md:grid-cols-2">
          {shown.map((b, i) => {
            const pct = Math.round(progressOf(b.status));
            return (
              <Link
                key={b._id}
                to={`/bookings/${b._id}`}
                className="group card card-lift animate-rise flex flex-col justify-between overflow-hidden border-zinc-800/90 bg-zinc-900/85 p-0 hover:border-fuchsia-500/40"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div>
                  <div className="h-1.5 w-full bg-gradient-to-r from-fuchsia-600 via-pink-500 to-purple-500" />
                  <div className="p-5">
                    <div className="flex items-start gap-4">
                      <ServiceBadge category={b.category} />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="truncate font-display text-lg font-bold text-white transition group-hover:text-fuchsia-300">
                            {b.trackingNumber}
                          </p>
                          <StatusBadge status={b.status} />
                        </div>
                        <p className="mt-0.5 text-sm text-zinc-400">
                          {serviceFor(b.category).label} · <span className="text-zinc-300">{b.area}</span>
                        </p>
                      </div>
                    </div>

                    <div className="mt-5">
                      <div className="mb-1.5 flex items-center justify-between text-xs text-zinc-400">
                        <span>Progress</span>
                        <span className="font-mono font-semibold text-fuchsia-300">{pct}%</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-zinc-800">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-fuchsia-500 via-pink-500 to-purple-400 transition-all duration-700"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-zinc-800/90 bg-zinc-950/60 px-5 py-3 text-sm">
                  <span className="font-display text-base font-bold text-white">Rs {b.amount}</span>
                  <span className="text-xs text-zinc-400">{new Date(b.createdAt).toLocaleDateString()}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}