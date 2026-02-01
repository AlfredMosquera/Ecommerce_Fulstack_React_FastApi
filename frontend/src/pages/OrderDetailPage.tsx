import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getOrder, type Order } from "../lib/api";

export default function OrderDetailPage() {
  const { orderId } = useParams();

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        if (!orderId) return;
        setLoading(true);
        setError("");
        const data = await getOrder(orderId);
        setOrder(data);
      } catch (e: any) {
        setError(e?.message || "No se pudo cargar el pedido");
      } finally {
        setLoading(false);
      }
    })();
  }, [orderId]);

  const itemsCount = order?.items?.reduce((s, it) => s + it.qty, 0) ?? 0;

  if (loading) {
    return (
      <div className="p-6 border rounded-2xl border-white/10 bg-white/5 text-slate-300">
        Cargando pedido...
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-4">
        <div className="p-6 text-red-200 border rounded-2xl border-red-500/30 bg-red-500/10">
          {error}
        </div>
        <Link to="/orders" className="text-indigo-300 hover:underline">
          ← Volver a pedidos
        </Link>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="space-y-4">
        <div className="p-6 border rounded-2xl border-white/10 bg-white/5 text-slate-300">
          Pedido no encontrado.
        </div>
        <Link to="/orders" className="text-indigo-300 hover:underline">
          ← Volver a pedidos
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Pedido #{order.id}</h1>
          <p className="text-sm text-slate-400">
            {new Date(order.created_at).toLocaleString()} ·{" "}
            <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-slate-200">
              {order.status}
            </span>
          </p>
        </div>

        <div className="flex gap-2">
          <Link
            to="/orders"
            className="px-4 py-2 text-sm border rounded-2xl border-white/10 bg-white/5 text-slate-200 hover:bg-white/10"
          >
            ← Pedidos
          </Link>
          <Link
            to="/"
            className="px-4 py-2 text-sm font-semibold text-white bg-indigo-500 rounded-2xl hover:bg-indigo-600"
          >
            Seguir comprando
          </Link>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="p-6 border lg:col-span-2 rounded-2xl border-white/10 bg-slate-950/40">
          <h2 className="mb-4 font-semibold">Items</h2>

          <div className="space-y-3">
            {(order.items || []).map((it) => (
              <div
                key={it.id}
                className="flex items-center justify-between gap-4 p-4 border rounded-2xl border-white/10 bg-white/5"
              >
                <div className="min-w-0">
                  <p className="font-semibold truncate">{it.name}</p>
                  <p className="text-sm text-slate-400">
                    ${Number(it.price).toFixed(2)} · qty {it.qty}
                  </p>
                </div>

                <p className="font-bold">
                  ${(Number(it.price) * it.qty).toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 border rounded-2xl border-white/10 bg-white/5">
          <h2 className="text-lg font-semibold">Resumen</h2>

          <div className="flex items-center justify-between mt-4 text-slate-300">
            <span>Items</span>
            <span className="font-semibold text-white">{itemsCount}</span>
          </div>

          <div className="flex items-center justify-between mt-2 text-slate-300">
            <span>Total</span>
            <span className="text-xl font-bold text-white">
              ${Number(order.total).toFixed(2)}
            </span>
          </div>

          <div className="p-4 mt-4 text-sm border rounded-2xl border-white/10 bg-slate-950/40 text-slate-300">
            <p className="mb-1 font-semibold text-white">ID</p>
            <p className="break-all">{order.id}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
