// frontend/src/pages/CartPage.tsx
import { Link, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { decQty, incQty, removeFromCart, clearCart } from "../store/slices/cartSlice";
import { createOrder } from "../lib/api";

import toast from "react-hot-toast";

export default function CartPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  // ✅ Soporta 2 formas: items como objeto (map) o como array
  const itemsState = useAppSelector((s) => (s.cart as any).items);
  const items = Array.isArray(itemsState) ? itemsState : Object.values(itemsState ?? {});

  const total = items.reduce((sum: number, it: any) => sum + it.price * it.qty, 0);

  const handleCheckout = async () => {
    try {
      if (items.length === 0) return;

      const payload = {
        items: items.map((it: any) => ({
          product_id: it.productId, // <-- esto debe existir en tu cartSlice
          name: it.name,
          price: it.price,
          qty: it.qty,
        })),
      };

      const order = await createOrder(payload);

      dispatch(clearCart());
      toast.success(`Pedido creado ✅ ID: ${order.id} | Total: $${order.total.toFixed(2)}`);

      navigate("/orders"); // ✅ mejor mandarlo a pedidos
    } catch (e) {
      toast.error("No se pudo crear el pedido");

    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-white/5 p-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Carrito</h1>
          {items.length > 0 && (
            <button
              onClick={() => dispatch(clearCart())}
              className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-200 hover:bg-white/10"
            >
              Vaciar
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-slate-300">Tu carrito está vacío.</p>
            <Link to="/" className="mt-4 inline-block text-indigo-300 hover:underline">
              Ir a productos
            </Link>
          </div>
        ) : (
          <div className="mt-6 space-y-3">
            {items.map((it: any) => (
              <div
                key={it.productId}
                className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-slate-950/40 p-4"
              >
                <div className="min-w-0">
                  <p className="truncate font-semibold">{it.name}</p>
                  <p className="text-sm text-slate-400">${it.price.toFixed(2)}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    className="h-9 w-9 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10"
                    onClick={() => dispatch(decQty(it.productId))}
                  >
                    -
                  </button>
                  <span className="w-8 text-center">{it.qty}</span>
                  <button
                    className="h-9 w-9 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10"
                    onClick={() => dispatch(incQty(it.productId))}
                  >
                    +
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <p className="w-24 text-right font-semibold">
                    ${(it.price * it.qty).toFixed(2)}
                  </p>
                  <button
                    className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-200 hover:bg-red-500/20"
                    onClick={() => dispatch(removeFromCart(it.productId))}
                  >
                    Quitar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
        <h2 className="text-lg font-semibold">Resumen</h2>

        <div className="mt-4 flex items-center justify-between text-slate-300">
          <span>Items</span>
          <span>{items.reduce((sum: number, it: any) => sum + it.qty, 0)}</span>
        </div>

        <div className="mt-2 flex items-center justify-between text-slate-300">
          <span>Total</span>
          <span className="text-xl font-semibold text-white">${total.toFixed(2)}</span>
        </div>

        <button
          className="mt-6 w-full rounded-2xl bg-indigo-500 px-4 py-3 font-semibold text-white hover:bg-indigo-600 disabled:opacity-50"
          disabled={items.length === 0}
          onClick={handleCheckout}
        >
          Checkout
        </button>

        <Link
          to="/"
          className="mt-3 block rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-center font-semibold text-slate-200 hover:bg-white/10"
        >
          Seguir comprando
        </Link>
      </div>
    </div>
  );
}
