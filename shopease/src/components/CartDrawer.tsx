import { Minus, Plus, Trash2, X, ShoppingBag } from "lucide-react";
import type { CartItem } from "../types";

interface CartDrawerProps {
    open: boolean;
    cart: CartItem[];
    total: number;
    onClose: () => void;
    onUpdateQuantity: (id: number, quantity: number) => void;
    onRemove: (id: number) => void;
    onCheckout: () => void;
}

export default function CartDrawer({
    open,
    cart,
    total,
    onClose,
    onUpdateQuantity,
    onRemove,
    onCheckout,
}: CartDrawerProps) {
    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50">
            <button
                className="absolute inset-0 bg-black/40"
                onClick={onClose}
                aria-label="Close shopping cart"
            />
            <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-xl">
                <div className="flex items-center justify-between border-b p-5">
                    <div className="flex items-center gap-2">
                        <ShoppingBag className="text-indigo-600" />
                        <h2 className="text-lg font-bold">Your Shopping Cart</h2>
                    </div>
                    <button
                        onClick={onClose}
                        aria-label="Close Cart"
                        className="rounded-lg p-2 hover:bg-slate-100"
                    >
                        <X />
                    </button>
                </div>

                {cart.length === 0 ? (
                    <div className="flex flex-1 flex-col items-center justify-center p-6">
                        <ShoppingBag size={48} className="text-slate-300" />
                        <h3 className="mt-4 font-semibold">Your cart is empty</h3>
                        <p className="mt-2 text-sm text-slate-500">
                            Add some products to get started.
                        </p>
                        <button
                            onClick={onClose}
                            className="mt-5 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white"
                        >
                            Continue Shopping
                        </button>
                    </div>
                ) : (
                    <>
                    <div className="flex-1 space-y-4 overflow-y-auto p-5">
                        {cart.map((item) => (
                            <div key={item.product.id} className="flex gap-3 border-b border-slate-100 pb-4" >
                                <img src={item.product.image} alt={item.product.name} className="h-20 20 rounded-xl object-cover"/>

                                <div className="min-w-0 flex-1">
                                    <h3 className="truncate text-sm font-semibold">
                                        {item.product.name}
                                    </h3>

                                    <p className="mt-1 text-sm font-bold text-indigo-600">
                                        KSh {(
                                            item.product.price * item.quantity
                                        ).toLocaleString("en-KE")}
                                    </p>

                                    <div className="mt-3 flex items-center gap-3">
                                        <button onClick={() => onUpdateQuantity(
                                            item.product.id,
                                            item.quantity - 1

                                        )} disabled={item.quantity <= 1}
                                        aria-label="Increase quantity" 
                                        className="rounded-lg border p-1 disabled:opacity-40">
                                            <Plus size={14}/>
                                        </button>
                                        
                                        <button
                                            onClick={() => onRemove(
                                                item.product.id)}
                                            aria-label="Remove product"
                                            className="ml-auto text-red-500 hover:text-red-700"
                                        >
                                            <Trash2 size={17} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mb-4 flex justify-between">
                        <span className="font-semibold">
                            Total
                        </span>
                        
                        <span className="text-xl font-bold text-indigo-600">
                            KSh
                            {total.toLocaleString("en-KE")}
                        </span>
                    </div>
                    <button onClick={onCheckout} className="w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-700">
                        Proceed to Checkout
                    </button>
                    <div/> 
                    </>
                )}
            </aside>
        </div>
    );
}
