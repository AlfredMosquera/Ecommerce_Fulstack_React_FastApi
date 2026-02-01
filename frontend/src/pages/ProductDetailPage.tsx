import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchProduct, type Product } from "../lib/api";
import { useAppDispatch } from "../store/hooks";
import { addToCart } from "../store/slices/cartSlice";

export default function ProductDetailPage() {
  // 🔥 OJO: usa el mismo nombre que tengas en App.tsx:
  // Si tu route es "/products/:id" -> usa { id }
  const { id } = useParams();

  const dispatch = useAppDispatch();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        setLoading(true);
        setError("");
        setProduct(null);

        if (!id) throw new Error("Producto inválido (sin id).");

        const data = await fetchProduct(id); // ✅ id string (Mongo ObjectId)
        if (mounted) setProduct(data);
      } catch (e: any) {
        if (mounted) setError(e?.message || "No se pudo cargar el producto");
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [id]);

  const handleAdd = () => {
    if (!product) return;
    dispatch(
      addToCart({
        productId: product.id,
        name: product.name,
        price: product.price,
        qty: 1,
      })
    );
  };

  if (loading) return <div className="text-slate-300">Cargando...</div>;

  if (error) {
    return (
      <div className="p-6 border rounded-2xl border-red-500/30 bg-red-500/10">
        <p className="text-red-200">{error}</p>
        <Link to="/" className="inline-block mt-4 text-indigo-300 hover:underline">
          Volver
        </Link>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="p-6 border rounded-2xl border-white/10 bg-white/5">
        <p className="text-slate-200">Producto no encontrado.</p>
        <Link to="/" className="inline-block mt-4 text-indigo-300 hover:underline">
          Volver
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="p-6 border rounded-2xl border-white/10 bg-white/5">
        <div className="overflow-hidden border aspect-square rounded-2xl border-white/10 bg-slate-950/30">
          {product.image_url ? (
            <img
              src={product.image_url}
              alt={product.name}
              className="object-cover w-full h-full"
            />
          ) : (
            <div className="flex items-center justify-center w-full h-full text-slate-500">
              Sin imagen
            </div>
          )}
        </div>
      </div>

      <div className="p-6 border rounded-2xl border-white/10 bg-white/5">
        <h1 className="text-3xl font-bold">{product.name}</h1>
        <p className="mt-2 text-slate-400">{product.description ?? ""}</p>

        <div className="flex items-end justify-between mt-6">
          <div>
            <p className="text-sm text-slate-400">Precio</p>
            <p className="text-2xl font-semibold">${product.price.toFixed(2)}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-slate-400">Stock</p>
            <p className="text-lg font-semibold">{product.stock}</p>
          </div>
        </div>

        <button
          onClick={handleAdd}
          className="w-full px-4 py-3 mt-6 font-semibold text-white bg-indigo-500 rounded-2xl hover:bg-indigo-600"
        >
          Agregar al carrito
        </button>

        <Link
          to="/"
          className="block px-4 py-3 mt-3 font-semibold text-center border rounded-2xl border-white/10 bg-white/5 text-slate-200 hover:bg-white/10"
        >
          Volver a productos
        </Link>
      </div>
    </div>
  );
}
