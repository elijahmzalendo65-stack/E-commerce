import { useMemo, useState } from "react";
import { CheckCircle2, ShoppingBag, X } from "lucide-react";

import Header from "./components/Header";
import ProductGrid from "./components/ProductGrid";
import CartDrawer from "./components/CartDrawer";
import CheckoutForm from "./components/CheckoutForm";

import { products } from "./data/products";
import { useCart } from "./hooks/useCart";

import type { CustomersDetails, Product } from "./types";

type SortOption =
  | "featured"
  | "price-low"
  | "price-high"
  | "name";

export type CustomerDetails = CustomersDetails;

export default function App() {
  const {
    cart,
    cartCount,
    cartTotal,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
  } = useCart();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState<SortOption>("featured");

  const [cartOpen, setCartOpen] = useState(false);
  const [checkout, setCheckout] = useState(false);

  const [selectedProduct, setSelectedProduct] =
    useState<Product | null>(null);

  const [notice, setNotice] = useState("");
  const [orderNumber, setOrderNumber] = useState("");

  const categories = [
    "All",
    ...new Set(products.map((product) => product.category)),
  ];

  const visibleProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.description.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || product.category === category;

      return matchesSearch && matchesCategory;
    });

    switch (sort) {
      case "price-low":
        result = [...result].sort((a, b) => a.price - b.price);
        break;

      case "price-high":
        result = [...result].sort((a, b) => b.price - a.price);
        break;

      case "name":
        result = [...result].sort((a, b) =>
          a.name.localeCompare(b.name)
        );
        break;
    }

    return result;
  }, [search, category, sort]);

  function handleAddToCart(product: Product) {
    const existing = cart.find(
      (item) => item.product.id === product.id
    );

    if (
      product.stock === 0 ||
      (existing && existing.quantity >= product.stock)
    ) {
      setNotice("Sorry, this product has reached its stock limit.");
      return;
    }

    addToCart(product);
    setNotice(`${product.name} added to your cart.`);
  }

  function handlePlaceOrder(details: CustomerDetails) {
    if (cart.length === 0) return;

    const generatedOrderNumber =
      `SE-${Date.now().toString().slice(-8)}`;

    console.log("Demo order:", {
      orderNumber: generatedOrderNumber,
      customer: details,
      items: cart,
      total: cartTotal,
    });

    setOrderNumber(generatedOrderNumber);
    clearCart();
    setCheckout(false);
    setCartOpen(false);
  }

  function continueShopping() {
    setOrderNumber("");
    setCartOpen(false);
    setCheckout(false);
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header
        cartCount={cartCount}
        search={search}
        setSearch={setSearch}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="mx-auto max-w-7xl px-4 py-8">
        {orderNumber ? (
          <section className="mx-auto max-w-xl rounded-2xl border border-green-200 bg-white p-8 text-center shadow-sm">
            <CheckCircle2
              size={58}
              className="mx-auto text-green-600"
            />

            <h2 className="mt-5 text-2xl font-bold text-slate-900">
              Order placed successfully!
            </h2>

            <p className="mt-3 text-sm text-slate-500">
              Thank you for shopping with ShopEase.
              This is a simulated order confirmation.
            </p>

            <p className="mt-5 rounded-xl bg-slate-100 p-4 font-semibold">
              Order reference: {orderNumber}
            </p>

            <button
              onClick={continueShopping}
              className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
            >
              Continue Shopping
            </button>
          </section>
        ) : checkout ? (
          <CheckoutForm
            total={cartTotal}
            onBack={() => setCheckout(false)}
            onPlaceOrder={handlePlaceOrder}
          />
        ) : (
          <>
            <section className="mb-10 overflow-hidden rounded-3xl bg-indigo-700 px-6 py-12 text-white sm:px-10 lg:py-16">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold uppercase tracking-widest text-indigo-200">
                  Welcome to ShopEase
                </p>

                <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-5xl">
                  Find the products you love.
                </h2>

                <p className="mt-4 max-w-xl text-sm leading-6 text-indigo-100 sm:text-base">
                  Discover quality products for your lifestyle,
                  workspace and everyday needs.
                </p>

                <a
                  href="#products"
                  className="mt-7 inline-block rounded-xl bg-white px-6 py-3 text-sm font-bold text-indigo-700 hover:bg-indigo-50"
                >
                  Explore Products
                </a>
              </div>
            </section>

            <section id="products">
              <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="text-sm font-semibold text-indigo-600">
                    OUR COLLECTION
                  </p>

                  <h2 className="mt-1 text-2xl font-bold text-slate-900">
                    Explore Products
                  </h2>

                  <p className="mt-2 text-sm text-slate-500">
                    {visibleProducts.length} products available
                  </p>
                </div>

                <select
                  value={sort}
                  onChange={(e) =>
                    setSort(e.target.value as SortOption)
                  }
                  className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500"
                  aria-label="Sort products"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="name">Name: A to Z</option>
                </select>
              </div>

              <div className="mb-7 flex gap-2 overflow-x-auto pb-2">
                {categories.map((item) => (
                  <button
                    key={item}
                    onClick={() => setCategory(item)}
                    className={`shrink-0 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                      category === item
                        ? "bg-indigo-600 text-white"
                        : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <ProductGrid
                products={visibleProducts}
                onAddToCart={handleAddToCart}
                onViewProduct={setSelectedProduct}
              />
            </section>
          </>
        )}
      </main>

      <footer className="mt-16 border-t border-slate-200 bg-white px-4 py-8 text-center">
        <div className="flex items-center justify-center gap-2 font-bold text-slate-900">
          <ShoppingBag size={19} className="text-indigo-600" />
          ShopEase
        </div>

        <p className="mt-2 text-sm text-slate-500">
          A React e-commerce learning project.
        </p>

        <p className="mt-2 text-xs text-slate-400">
          © {new Date().getFullYear()} ShopEase. Demo application.
        </p>
      </footer>

      {notice && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 z-[70] flex -translate-x-1/2 items-center gap-3 rounded-xl bg-slate-900 px-5 py-3 text-sm text-white shadow-lg"
        >
          {notice}

          <button
            onClick={() => setNotice("")}
            aria-label="Dismiss notification"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6">
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute right-4 top-4 rounded-lg bg-white p-2 shadow"
              aria-label="Close product details"
            >
              <X />
            </button>

            <div className="grid gap-6 sm:grid-cols-2">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="h-64 w-full rounded-xl object-cover"
              />

              <div className="pt-5 sm:pt-8">
                <p className="text-sm font-semibold text-indigo-600">
                  {selectedProduct.category}
                </p>

                <h2 className="mt-2 text-2xl font-bold text-slate-900">
                  {selectedProduct.name}
                </h2>

                <p className="mt-4 text-sm leading-6 text-slate-500">
                  {selectedProduct.description}
                </p>

                <p className="mt-5 text-2xl font-bold text-indigo-600">
                  KSh {selectedProduct.price.toLocaleString("en-KE")}
                </p>

                <p className="mt-2 text-sm text-slate-500">
                  Rating: {selectedProduct.rating}/5
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  Stock: {selectedProduct.stock}
                </p>

                <button
                  onClick={() => handleAddToCart(selectedProduct)}
                  disabled={selectedProduct.stock === 0}
                  className="mt-6 w-full rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700 disabled:bg-slate-300"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <CartDrawer
        open={cartOpen}
        cart={cart}
        total={cartTotal}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
        onCheckout={() => {
          if (cart.length > 0) {
            setCartOpen(false);
            setCheckout(true);
          }
        }}
      />
    </div>
  );
}