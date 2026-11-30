import { ShoppingCart, Star } from "lucide-react";
import type { Product } from "../types";

interface ProductCardProps {
    product: Product;
    onAddCart: (product: Product) => void;
    onViewProduct: (product: Product) => void;
}

export default function ProductCard({
    product,
    onAddCart,
    onViewProduct,
}: ProductCardProps) {
    return (
        <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <button
                type="button"
                onClick={() => onViewProduct(product)}
                className="block w-full text-left"
                aria-label={`View ${product.name}`}
            >
                <div className="h-52 overflow-hidden bg-slate-100">
                    <img src={product.image} alt={product.name} className="h-full w-full object-cover transtion duration-300 hover:scale-105"/>
                </div>
            </button>
            <div className="p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">
                    {product.category}
                </p>

                <button onClick={() => onViewProduct(product)} className="mt-2 flex items-left font-semibold text-slate-900 hover:text-indigo-600">
                    {product.name}
                </button>
                <div className="mt-2 flex items-center gap-1 text-sm text-amber-500">
                    <Star size={15} fill="currentColor" />
                    <span> {product.rating} </span>
                    <span className="text-slate-400">/ 5 </span>
                </div>
                <div className="mt-4 flex items-center justify-between gap-2">
                    <p className="text-lg font-bold text-slate-900">
                        KSh {product.price.toLocaleString("en-KE")}
                    </p>

                    <button onClick={() => onAddCart(product)} disabled={product.stock === 0} className="rounded-xl bg-indigo-600 p-3 text-white transition hover:bg-indigo-700 disabled:bg-slate-300" 
                        aria-label={'Add $ {product.name} to cart'}>
                            <ShoppingCart size={18} />
                    </button>
                </div>

                <p className="mt-2 text-xs text-slate-500">
                    {product.stock > 0 ? '${product.stock} available' : "Out of stock"}
                </p>
            </div>
        </article>
    );
}