import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchProduct, type Product } from "../lib/api";
import { useAppDispatch } from "../store/hooks";
import { addToCart } from "../store/slices/cartSlice";

export default function ProductDetailPage() {
  const { id } = useParams(); // id es string
  const dispatch = useAppDispatch();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setError("");

        if (!id) throw new Error("Producto inválido");

        const data = await fetchProduct(id); // ✅ string
        setProduct(data);
      } catch (e: any) {
        setError(e?.message || "No se pudo cargar el producto");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) {
    return (
      <div className="p-6 border rounded-2xl border-white/10 bg-white/5 text-slate-300">
        Cargando producto...
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-4">
        <div className="p-6 text-red-200 border rounded-2xl border-red-500/30 bg-red-500/10">
          {error}
        </div>
        <Link to="/" className="text-indigo-300 hover:underline">
          ← Volver a productos
        </Link>
      </div>
    );
  }

  if (!product) return null;

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="p-6 border lg:col-span-2 rounded-2xl border-white/10 bg-slate-950/40">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">{product.name}</h1>
            <p className="mt-1 text-sm text-slate-400">{product.description}</p>
          </div>
          <p className="text-2xl font-bold">${Number(product.price).toFixed(2)}</p>
        </div>

        <button
          className="w-full px-4 py-3 mt-6 font-semibold text-white bg-indigo-500 rounded-2xl hover:bg-indigo-600"
          onClick={() =>
            dispatch(
              addToCart({
                productId: product.id, // ✅ string (mongo id)
                name: product.name,
                price: Number(product.price),
                qty: 1,
              })
            )
          }
        >
          Agregar al carrito
        </button>

        <Link to="/" className="block mt-4 text-indigo-300 hover:underline">
          ← Volver a productos
        </Link>
      </div>

      <div className="p-6 border rounded-2xl border-white/10 bg-white/5">
        <h2 className="text-lg font-semibold">Detalles</h2>
        <div className="mt-4 space-y-2 text-sm text-slate-300">
          <div className="p-4 border rounded-2xl border-white/10 bg-slate-950/40">
            <p className="text-xs text-slate-400">ID</p>
            <p className="break-all">{product.id}</p>
          </div>
          <p>Stock: <span className="font-semibold text-white">{product.stock ?? 0}</span></p>
        </div>
      </div>
    </div>
  );
}

