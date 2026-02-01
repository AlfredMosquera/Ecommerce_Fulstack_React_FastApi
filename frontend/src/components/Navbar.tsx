import { Link, NavLink } from "react-router-dom";
import { useAppSelector } from "../store/hooks";



export default function Navbar() {
    
    const cartCount = useAppSelector((s) =>
    Object.values(s.cart.items).reduce((sum, it) => sum + it.qty, 0)
    );



  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-500" />
          <div className="leading-tight">
            <p className="text-sm font-semibold">E-commerce</p>
            <p className="text-xs text-slate-400">Docker Full Stack</p>
            <p className="text-xs text-red-400">NAV v2</p>

          </div>
        </Link>

        <nav className="flex items-center gap-2">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `rounded-xl px-3 py-2 text-sm ${
                isActive
                  ? "bg-white/10 text-white"
                  : "text-slate-300 hover:bg-white/5 hover:text-white"
              }`
            }
          >
            Productos
          </NavLink>

        
          <NavLink
            to="/orders"
            className={({ isActive }) =>
              `rounded-xl border px-3 py-2 text-sm ${
                isActive
                  ? "border-white/20 bg-white/10 text-white"
                  : "border-white/10 bg-white/5 text-slate-200 hover:bg-white/10"
              }`
            }
          >
            Pedidos
          </NavLink>


          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `rounded-xl px-3 py-2 text-sm ${
                isActive
                  ? "bg-white/10 text-white"
                  : "text-slate-300 hover:bg-white/5 hover:text-white"
              }`
            }
          >
            Carrito{" "}
            {cartCount > 0 && (
              <span className="ml-2 rounded-full bg-indigo-500 px-2 py-0.5 text-xs">
                {cartCount}
              </span>
            )}
          </NavLink>


        </nav>
      </div>
    </header>
  );
}
