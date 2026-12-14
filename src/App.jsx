
import { useEffect, useMemo, useState } from "react";
import { ErrorBoundary } from "react-error-boundary";

import ProductGridSkeleton from "./components/ProductGridSkeleton";
import RefreshingBadge from "./components/RefreshingBadge";
import ErrorState from "./components/ErrorState";
import EmptyState from "./components/EmptyState";
import ReviewsWidget from "./components/ReviewsWidget";
import WidgetFallback from "./components/WidgetFallback";
import { useDelayedFlag } from "./hooks/useDelayedFlag";

const API_URL = "https://dummyjson.com";

export default function App() {
  
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState(null);
  const [isFetching, setIsFetching] = useState(true);

  const [category, setCategory] = useState("");
  const [query, setQuery] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [testServerError, setTestServerError] = useState(false);

  const hasLoaded = status !== "loading";
  const showSpinner = useDelayedFlag(isFetching && hasLoaded, 300);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      setIsFetching(true);
      setError(null);

      if (products.length === 0) {
        setStatus("loading");
      }

      try {
        const endpoint = testServerError
          ? "https://httpstat.us/500"
          : category
            ? `${API_URL}/products/category/${encodeURIComponent(category)}?limit=12`
            : `${API_URL}/products?limit=12`;

        const [productsResponse, categoriesResponse] =
          await Promise.all([
            fetch(endpoint, { signal: controller.signal }),
            fetch(`${API_URL}/products/category-list`, {
              signal: controller.signal,
            }),
          ]);

        if (!productsResponse.ok) {
          throw new Error(
            `We couldn't load products. Server returned ${productsResponse.status}.`
          );
        }

        if (!categoriesResponse.ok) {
          throw new Error("We couldn't load product categories.");
        }

        const productsData = await productsResponse.json();
        const categoriesData = await categoriesResponse.json();

        setProducts(productsData.products);
        setCategories(categoriesData);
        setStatus(productsData.products.length === 0 ? "empty" : "success");
      } catch (err) {
        if (err.name === "AbortError") return;

        setError(err.message);
        setStatus(products.length > 0 ? "stale-with-error" : "error");
      } finally {
        if (!controller.signal.aborted) {
          setIsFetching(false);
        }
      }
    }

    loadProducts();

    return () => controller.abort();
  }, [category, reloadKey, testServerError]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      product.title.toLowerCase().includes(query.toLowerCase())
    );
  }, [products, query]);

  function retryLoading() {
    setTestServerError(false);
    setReloadKey((previous) => previous + 1);
  }

  function testServerFailure() {
    setTestServerError(true);
    setReloadKey((previous) => previous + 1);
  }

  function clearFilters() {
    setQuery("");
    setCategory("");
  }

  const statusMessage =
    status === "loading"
      ? "Loading products..."
      : isFetching
        ? "Refreshing products..."
        : status === "success"
          ? `${filteredProducts.length} products loaded`
          : status === "empty"
            ? "No products available"
            : "There was a problem loading products";

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Week 9 - Day 2
          </h1>
          <p className="mt-2 text-slate-600">
            Loading, Error and Empty State Patterns
          </p>
        </header>

        <section className="mb-6 rounded-xl bg-white p-5 shadow">
          <h2 className="mb-4 text-xl font-semibold text-slate-800">
            Mini Shop Products
          </h2>

          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search products..."
              className="flex-1 rounded-lg border border-slate-300 px-4 py-2 outline-none focus:border-blue-500"
              aria-label="Search products"
            />

            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="rounded-lg border border-slate-300 px-4 py-2"
              aria-label="Filter by category"
            >
              <option value="">All categories</option>
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <button
              onClick={retryLoading}
              disabled={isFetching}
              className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
            >
              Refresh
            </button>
          </div>

          <button
            onClick={testServerFailure}
            className="mt-3 text-sm text-blue-700 underline"
          >
            Test server error
          </button>
        </section>

        <p aria-live="polite" className="sr-only">
          {statusMessage}
        </p>

        {status === "loading" && <ProductGridSkeleton count={8} />}

        {status === "error" && (
          <ErrorState
            error={error}
            onRetry={retryLoading}
            title="Unable to load products"
          />
        )}

        {status === "stale-with-error" && (
          <>
            <div
              role="alert"
              className="mb-4 rounded-lg border border-blue-200 bg-blue-50 p-4 text-blue-800"
            >
              We couldn't refresh the products. Showing the previous results.
              <button
                onClick={retryLoading}
                className="ml-2 font-semibold underline"
              >
                Try again
              </button>
            </div>

            <div
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
              aria-busy={isFetching}
            >
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}

        {(status === "success" || status === "empty") && (
          <>
            {showSpinner && <RefreshingBadge />}

            {filteredProducts.length === 0 ? (
              <EmptyState
                title={
                  query
                    ? `No products match "${query}"`
                    : "No products available"
                }
                description="Try a different search or remove the filters."
                action={
                  <button
                    onClick={clearFilters}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                  >
                    Clear filters
                  </button>
                }
              />
            ) : (
              <div
                className={`grid grid-cols-1 gap-4 transition-opacity sm:grid-cols-2 lg:grid-cols-4 ${
                  isFetching ? "opacity-60" : "opacity-100"
                }`}
                aria-busy={isFetching}
              >
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </>
        )}

        <section className="mt-12 rounded-xl bg-white p-6 shadow">
          <h2 className="mb-4 text-xl font-semibold text-slate-800">
            Empty State Examples
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            <EmptyState
              title="Your cart is empty"
              description="Products you add to your cart will appear here."
            />

            <EmptyState
              title="No search results"
              description="Try changing your search words."
            />

            <EmptyState
              title="All orders delivered"
              description="You have no pending orders."
            />
          </div>
        </section>

        <section className="mt-12">
          <h2 className="mb-4 text-xl font-semibold text-slate-800">
            Reviews Section
          </h2>

          <ErrorBoundary
            FallbackComponent={WidgetFallback}
            onError={(error) => console.error("Reviews error:", error)}
          >
            <ReviewsWidget />
          </ErrorBoundary>
        </section>
      </div>
    </main>
  );
}

function ProductCard({ product }) {
  return (
    <article className="overflow-hidden rounded-xl bg-white shadow">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="aspect-square w-full object-cover"
      />

      <div className="p-4">
        <h3 className="font-semibold text-slate-800">
          {product.title}
        </h3>

        <p className="mt-2 font-bold text-blue-700">
          ${product.price}
        </p>
      </div>
    </article>
  );
}
