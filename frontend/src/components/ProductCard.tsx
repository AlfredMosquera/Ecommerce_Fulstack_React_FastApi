import { Link } from "react-router-dom";
import { useAppDispatch } from "../store/hooks";
import { addToCart } from "../store/slices/cartSlice";
import type { Product } from "../lib/api";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const dispatch = useAppDispatch();

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault(); // evita que navegue al detalle si haces click en el botón
    e.stopPropagation();

    dispatch(
      addToCart({
        productId: product.id,
        name: product.name,
        price: product.price,
        qty: 1,
      })
    );
  };

  return (
    <Link
      to={`/products/${product.id}`}
      className="block p-4 transition border group rounded-2xl border-white/10 bg-white/5 hover:bg-white/10"
    >
      <div className="w-full overflow-hidden border aspect-square rounded-xl border-white/10 bg-slate-950/30">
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

      <div className="flex items-start justify-between gap-3 mt-4">
        <div className="min-w-0">
          <p className="font-semibold truncate">{product.name}</p>
          <p className="text-sm truncate text-slate-400">
            {product.description ?? ""}
          </p>
        </div>

        <div className="text-right">
          <p className="font-semibold">${product.price.toFixed(2)}</p>
          <p className="text-xs text-slate-400">stock: {product.stock}</p>
        </div>
      </div>

      <div className="flex items-center justify-between mt-4">
        <div className="flex flex-wrap gap-2">
          {(product.tags ?? []).slice(0, 2).map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-slate-200"
            >
              {t}
            </span>
          ))}
        </div>

        <button
          onClick={handleAdd}
          className="px-3 py-2 text-sm font-semibold text-white bg-indigo-500 rounded-xl hover:bg-indigo-600"
        >
          Agregar
        </button>
      </div>
    </Link>
  );
}


