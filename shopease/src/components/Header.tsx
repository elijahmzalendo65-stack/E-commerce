import { ShoppingBag, Search, Menu } from "lucide-react";

interface HeaderProps{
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
                <div className="font-semibold text-slate-900">
                    <span className="text-lg">ShopEase</span>
                </div>

               </div>
               <label className="hidden flex-1 items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 sm:flex sm:max-w-md">
                    <Search size={18} className="text-slate-400" />
                    <input
                        type="search"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search products..."
                        aria-label="Search products"
                        className="w-full bg-transparent text-sm outline-none"
                    />
               </label>
               <div className="flex items-center gap-2">
                    <button type="button" className="rounded-lg p-2 text-slate-600 sm:hidden" aria-label="Open menu">
                        <Menu size={22} />
                    </button>
                    <button
                        type="button"
                        onClick={onOpenCart}
                        aria-label={`Open cart, ${cartCount} items`}
                        className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white"
                    >
                        Cart ({cartCount})
                    </button>
               </div>
            </div>
        </header>
    )
}
