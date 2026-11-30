import type { Product } from "../types";
import ProductCard from "./ProductCard";

interface ProductGridProps {
    products: Product[];
    onAddToCart: (product: Product) => void;
    onViewProduct: (product: Product) => void;

}

export default function ProductGrid({
    products,
    onAddToCart,
    onViewProduct,
}: ProductGridProps) {
    if (products.length === 0) {
        return (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
            <h3 className="font-semibold text-semibold text-slate-800">
            No products found
            </h3>
            <p className="mt-2 text-sm text-slate-500">
            Try changing your search or category.
            </p>
            </div>
        );
    }
    return (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
                <ProductCard key={product.id} product={product} onAddCart={onAddToCart} 
                onViewProduct={onViewProduct}/>
            ))}

        </div>
    );
}