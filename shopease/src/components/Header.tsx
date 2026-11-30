
import { ShoppingBag, Search, Menu } from "lucide-react";

interface HeaderProps {
  cartCount: number;
  search: string;
  setSearch: (value: string) => void;
  onOpenCart: () => void;
}

export default function Header({
  cartCount,
  search,
  setSearch,
  onOpenCart,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4">
        <div className="flex items-center gap-2">
          <div className="rounded-xl bg-indigo-600 p-2 text-white">
            <ShoppingBag size={22} />
          </div>

          <h1 className="text-xl font-bold text-slate-900">
            ShopEase
          </h1>
        </div>

        <div className="hidden max-w-md flex-1 md:block">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-3 text-slate-400"
            />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        <button
          onClick={onOpenCart}
          className="relative flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          <ShoppingBag size={19} />
          <span className="hidden sm:inline">Cart</span>

          {cartCount > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-xs font-bold text-indigo-600">
              {cartCount}
            </span>
          )}
        </button>
      </div>

      <div className="mx-auto block max-w-7xl px-4 pb-3 md:hidden">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
        />
      </div>
    </header>
  );
}
