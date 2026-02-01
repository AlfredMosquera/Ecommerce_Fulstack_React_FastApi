import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "danger" | "ghost";

const styles: Record<Variant, string> = {
  primary:
    "bg-indigo-500 hover:bg-indigo-600 text-white border border-white/10",
  secondary:
    "bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10",
  danger:
    "bg-red-500/10 hover:bg-red-500/20 text-red-200 border border-red-500/30",
  ghost: "bg-transparent hover:bg-white/5 text-slate-200 border border-white/10",
};

export default function Button({
  className = "",
  variant = "secondary",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button
      {...props}
      className={`rounded-2xl px-4 py-2 font-semibold disabled:opacity-50 ${styles[variant]} ${className}`}
    />
  );
}
