"use client";
import ProductFilters from "@/components/LandingPage/ProductFilter";
import { ProductGrid } from "@/components/LandingPage/ProductGrid";
import { Button } from "@/components/ui/button";
import type {
  ALL_CATEGORIES_QUERY_RESULT,
  FILTER_PRODUCTS_BY_NAME_QUERY_RESULT,
} from "@/sanity.types";
import { PanelLeft, PanelLeftClose } from "lucide-react";
import { useState } from "react";
import { useRef, useEffect } from "react";

interface ProductSectionProps {
  categories: ALL_CATEGORIES_QUERY_RESULT;
  products: FILTER_PRODUCTS_BY_NAME_QUERY_RESULT;
  searchQuery: string;
}
export default function ProductSection({
  categories,
  products,
  searchQuery,
}: ProductSectionProps) {
  const [filtersOpen, setFiltersOpen] = useState(true);
  const sidebarRef = useRef<HTMLDivElement | null>(null);

  // useEffect(() => {
  //   if (filtersOpen && sidebarRef.current) {
  //     sidebarRef.current.scrollIntoView({
  //       behavior: "smooth",
  //       block: "start",
  //     });
  //   }
  // }, [filtersOpen]);

  return (
    <div>
      <div className="flex flex-col gap-6">
        {/* Header with results count and filter toggle */}
        <div className="gap-4 flex items-center justify-between">
          <p className="text-sm text-zinc-600 dark:text-zin-400">
            {products.length}{" "}
            {products.length === 1 || products.length === 0
              ? "product"
              : "products"}{" "}
            found
            {searchQuery && (
              <span>
                for &quot; <span className="font-semibold">{searchQuery}</span>
              </span>
            )}
          </p>
          {/*filter toggle button   */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="flex items-center gap-2 border-zinc-300 bg-white shadow-sm transition-all hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:bg-zinc-800"
            aria-label={filtersOpen ? "Hide filters" : "Show filters"}
          >
            {filtersOpen ? (
              <>
                <PanelLeftClose className="h-4 w-4" />
                <span className="hidden sm:inline">Hide Filters</span>
                <span className="sm:hidden">Hide</span>
              </>
            ) : (
              <>
                <PanelLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Show Filters</span>
                <span className="sm:hidden">Filters</span>
              </>
            )}
          </Button>
        </div>
        {/* Main content*/}
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Sidebar Filters - completely hidden when collapsed on desktop */}

          <aside
            ref={sidebarRef}
            className={`shrink-0 transition-all duration-300 ease-in-out ${
              filtersOpen ? "w-full lg:w-72 lg:opacity-100" : "hidden lg:hidden"
            }`}
          >
            <ProductFilters categories={categories} />
          </aside>

          {/* Product Grid - expands to full width when filters hidden */}
          <main className="flex-1 transition-all duration-300">
            <ProductGrid products={products}></ProductGrid>
          </main>
        </div>
      </div>
    </div>
  );
}
