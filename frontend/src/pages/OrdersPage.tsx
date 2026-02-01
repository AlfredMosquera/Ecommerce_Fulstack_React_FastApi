import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getOrders, type Order } from "../lib/api";

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getOrders();
        // newest first
        setOrders([...data].sort((a, b) => b.id - a.id));
      } catch (e: any) {
        setError(e?.message || "No se pudieron cargar los pedidos");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Pedidos</h1>
          <p className="text-slate-400 text-sm">Historial de pedidos creados</p>
        </div>

        <Link
          to="/"
          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 hover:bg-white/10"
        >
          Seguir comprando
        </Link>
      </div>

      {loading && (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-slate-300">
          Cargando pedidos...
        </div>
      )}

      {!loading && error && (
        <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-6 text-red-200">
          {error}
        </div>
      )}

      {!loading && !error && orders.length === 0 && (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-slate-300">
          No tienes pedidos aún.
        </div>
      )}

      {!loading && !error && orders.length > 0 && (
        <div className="grid gap-3">
          {orders.map((o) => (
            <Link
              key={o.id}
              to={`/orders/${o.id}`}
              className="group rounded-2xl border border-white/10 bg-slate-950/40 p-5 hover:bg-white/5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <p className="font-semibold">
                    Pedido #{o.id}{" "}
                    <span className="ml-2 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-slate-200">
                      {o.status}
                    </span>
                  </p>
                  <p className="text-xs text-slate-400">
                    {new Date(o.created_at).toLocaleString()}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-sm text-slate-300">
                    Items:{" "}
                    <span className="font-semibold text-white">
                      {o.items?.reduce((s, it) => s + it.qty, 0) ?? 0}
                    </span>
                  </p>
                  <p className="text-lg font-bold text-white">
                    ${Number(o.total).toFixed(2)}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {(o.items || []).slice(0, 3).map((it) => (
                  <span
                    key={it.id}
                    className="rounded-full border border-white/10 bg-white/5 px-2 py-1 text-xs text-slate-200"
                  >
                    {it.name} × {it.qty}
                  </span>
                ))}
                {(o.items || []).length > 3 && (
                  <span className="rounded-full border border-white/10 bg-white/5 px-2 py-1 text-xs text-slate-300">
                    +{(o.items || []).length - 3} más
                  </span>
                )}
              </div>

              <p className="mt-4 text-sm text-indigo-300 group-hover:underline">
                Ver detalle →
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
