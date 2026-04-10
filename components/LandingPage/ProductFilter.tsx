"use client";

// NextJS navigation
import { useRouter, useSearchParams } from "next/navigation";
// React hooks
import React, { useCallback, useState, useEffect } from "react";
// UI components (shadcn)
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
// Icons
import { X } from "lucide-react";
// Constants (data tĩnh)
import { COLORS, MATERIALS, SORT_OPTIONS } from "@/lib/constants/filters";
// Types
import type { ALL_CATEGORIES_QUERY_RESULT } from "@/sanity.types";
// khai báo kiểu dữ liệu drop, dùng để render dropdown category

interface ProductFilterProps {
  categories: ALL_CATEGORIES_QUERY_RESULT;
}

export default function ProductFilters({ categories }: ProductFilterProps) {
  // router and searchParams
  const router = useRouter();
  const searchParams = useSearchParams(); //lay URL hien tai, Ex: ?q=chair&category=sofa
  // Parse data từ URL
  const currentSearch = searchParams.get("q") ?? "";
  const currentCategory = searchParams.get("category") ?? "";
  const currentColor = searchParams.get("color") ?? "";
  const currentMaterial = searchParams.get("material") ?? "";
  const currentSort = searchParams.get("sort") ?? "name";
  const urlMinPrice = Number(searchParams.get("minPrice") || 0);
  const urlMaxPrice = Number(searchParams.get("maxPrice") || 5000);
  const currentInStock = searchParams.get("inStock") === "true";
  //state slider
  // Local state for price range (for smooth slider dragging)xxxxxxxxx
  const [priceRange, setPriceRange] = useState<[number, number]>([
    urlMinPrice,
    urlMaxPrice,
  ]);
  // Sync state với URL, user click filter khác ->URL thay đổi-> silder update theo
  // Sync local state when URL changes
  useEffect(() => {
    setPriceRange([urlMinPrice, urlMaxPrice]);
  }, [urlMinPrice, urlMaxPrice]);

  // các filter active (khác giá trị ban đầu)
  // Check which filters are active

  const isSearchActive = !!currentSearch;
  const isCategoryActive = !!currentCategory;
  const isColorActive = !!currentColor;
  const isMaterialActive = !!currentMaterial;
  const isPriceActive = urlMinPrice > 0 || urlMaxPrice < 5000;
  const isInStockActive = currentInStock;

  // check filter nào đang Active
  const hasActiveFilters =
    isSearchActive ||
    isCategoryActive ||
    isColorActive ||
    isMaterialActive ||
    isPriceActive ||
    isInStockActive;

  // Count active filters
  const activeFilterCount = [
    isSearchActive,
    isCategoryActive,
    isColorActive,
    isMaterialActive,
    isPriceActive,
    isInStockActive,
  ].filter(Boolean).length;

  //useCallback giữ function không bị tạo lại
  const updateParams = useCallback(
    //update: object containing the filters want to update
    (updates: Record<string, string | number | null>) => {
      // clone params, tại sao phải cần clone: ví dụ Mất param cũ: router.push("?category=sofa"); 👉 mất hết filter khác
      const params = new URLSearchParams(searchParams.toString());
      // duyệt các filter cần update
      Object.entries(updates).forEach(([key, value]) => {
        if (value === null || value === "" || value === 0) {
          params.delete(key);
        } else {
          params.set(key, String(value));
          // luôn convert sang string vì URL chỉ hiểu string
        }
      });
      // change URL without reloading the page
      // scroll false ko can scroll lên đầu page
      router.push(`?${params.toString()}`, { scroll: false });
      // params.toString() chuyển đổi toàn bộ các thiết lập tìm kiếm của bạn thành một chuỗi văn bản (string) đúng chuẩn để gắn lên thanh địa chỉ (URL).
    },
    [router, searchParams],
  );
  // handle Search submit
  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); //Ngăn hành vi mặc định của form Nếu không có dòng này: Form submit → reload trang Có dòng này: Form submit → không reload → xử lý bằng JS
    const formData = new FormData(e.currentTarget); //e.currentTarget = chính cái <form> 📌 FormData lấy tất cả input trong form
    const searchQuery = formData.get("search") as string; //get value input

    updateParams({ q: searchQuery || null });
  };
  // Clear ALL filters
  const handleClearFilters = () => {
    // dung / reset toan bo params
    router.push("/", { scroll: false });
  };
  // Clear từng filter
  const clearSingleFilter = (key: string) => {
    if (key === "price") {
      updateParams({ minPrice: null, MaxPrice: null });
    } else {
      updateParams({ [key]: null });
    }
  };

  // Helper for filter label with active indicator
  //component nhỏ (helper component) dùng để hiển thị label của filter + trạng thái active + nút xoá filter
  const FilterLabel = ({
    children,
    isActive,
    filterKey,
  }: {
    children: React.ReactNode;
    isActive: boolean;
    filterKey: string;
  }) => (
    <div className="mb-2 flex items-center justify-between">
      <span
        className={`block text-sm font-medium ${isActive ? "text-zinc-900 dark:text-zinc-100" : "text-zinc-700 dark:text-zinc-300"}`}
      >
        {children}
        {isActive && (
          <Badge className="ml-2 h-5 bg-amber-500 px-1.5 text-xs text-white hover:bg-amber-500">
            Active
          </Badge>
        )}
      </span>
      {isActive && (
        <button
          type="button"
          onClick={() => clearSingleFilter(filterKey)}
          aria-label={`Clear ${filterKey} filter`}
          className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
        >
          <X className="h-4 w-4"></X>
        </button>
      )}
    </div>
  );

  return (
    <div className="space-y-6 rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
      {/* Clear Filters - Show at top when active */}
      {hasActiveFilters && (
        <div className="rounded-lg border-2 border-amber-300 bg-amber-50 p-3 dark:border-amber-700 dark:bg-amber-950">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-medium text-amber-800 dark:text-amber-200">
              {activeFilterCount}{" "}
              {activeFilterCount === 1 ? "filter" : "filters"} applied
            </span>
          </div>
          <Button
            size="sm"
            onClick={handleClearFilters}
            className="w-full bg-amber-500 text-white hover:bg-amber-600 dark:bg-amber-600 dark:hover:bg-amber-700"
          >
            <X className="mr-2 h-4 w-4"></X>
            Clear All Filters
          </Button>
        </div>
      )}
      {/* Search */}
      <div>
        <FilterLabel isActive={isSearchActive} filterKey="q">
          Search
        </FilterLabel>
        <form onSubmit={handleSearchSubmit} className="flex gap-2">
          <Input
            name="search"
            placeholder="Search products..."
            defaultValue={currentSearch}
            className={`flex-1 ${
              isSearchActive
                ? "border-amber-500 ring-1 ring-amber-500 dark:border-amber-400 dark:ring-amber-400"
                : ""
            }`}
          />
          <Button type="submit" size="sm">
            Search
          </Button>
        </form>
      </div>

      {/* Category */}
      <div>
        <FilterLabel isActive={isCategoryActive} filterKey="category">
          Category
        </FilterLabel>
        <Select
          value={currentCategory || "all"}
          onValueChange={(value) =>
            updateParams({ category: value === "all" ? null : value })
          }
        >
          <SelectTrigger
            className={
              isCategoryActive
                ? "border-amber-500 ring-1 ring-amber-500  dark:border-amber-400 dark:ring-amber-400"
                : ""
            }
          >
            <SelectValue placeholder="All Categories"></SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((category) => (
              <SelectItem key={category._id} value={category.slug ?? ""}>
                {category.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      {/* Color */}
      <div>
        <FilterLabel isActive={isColorActive} filterKey="color">
          Color
        </FilterLabel>
        <Select
          value={currentColor || "all"}
          onValueChange={(value) =>
            updateParams({ color: value === "all" ? null : value })
          }
        >
          <SelectTrigger
            className={
              isColorActive
                ? "border-amber-500 ring-1 ring-amber-500  dark:border-amber-400 dark:ring-amber-400"
                : ""
            }
          >
            <SelectValue placeholder="All Colors"></SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Colors</SelectItem>
            {COLORS.map((color) => (
              <SelectItem key={color.value} value={color.value}>
                {color.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Material */}
      <div>
        <FilterLabel isActive={isMaterialActive} filterKey="material">
          Material
        </FilterLabel>
        <Select
          value={currentMaterial || "all"}
          onValueChange={(value) =>
            updateParams({ material: value === "all" ? null : value })
          }
        >
          <SelectTrigger
            className={
              isMaterialActive
                ? "border-amber-500 ring-1 ring-amber-500  dark:border-amber-400 dark:ring-amber-400"
                : ""
            }
          >
            <SelectValue placeholder="All Materials"></SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Materials</SelectItem>
            {MATERIALS.map((material) => (
              <SelectItem key={material.value} value={material.value}>
                {material.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Price Range */}
      <div>
        <FilterLabel isActive={isPriceActive} filterKey="price">
          Price Range: £{priceRange[0]} - £{priceRange[1]}
        </FilterLabel>
        {/* range slider (2 thumb)→ value LUÔN là [min, max] */}
        <Slider
          min={0}
          max={5000}
          step={100}
          value={priceRange}
          // User kéo slider → value thay đổi → setPriceRange → UI cập nhật ngay
          // luu y KHÔNG update URL ở đây Vì: Kéo 1 lần → chạy 100 lần → lag + spam router
          // flow Kéo slider → UI thay đổi (onValueChange), Thả chuột → update URL (onValueCommit)
          onValueChange={(value) => setPriceRange(value as [number, number])} //Type Assertion (ép kiểu)
          onValueCommitted={(value) => {
            const [min, max] = value as number[];

            updateParams({
              minPrice: min > 0 ? min : null,
              maxPrice: min < 5000 ? max : null,
            });
          }}
          className={`mt-4 ${isPriceActive ? "[&_[role=slider]]:border-amber-500 [&_[role=slider]]:ring-amber-500" : ""}`}
        ></Slider>
      </div>

      {/* In Stock Only */}
      <div>
        <label className="flex cursor-pointer items-center gap-3">
          <input
            type="checkbox"
            checked={currentInStock}
            onChange={(e) =>
              updateParams({ inStock: e.target.checked ? "true" : null })
            }
            className="h-5 w-5 rounded border-zinc-300 text-amber-500 focus:ring-amber-500 dark:border-zinc-600 dark:bg-zinc-800"
          />
          <span
            className={`text-sm font-medium ${
              isInStockActive
                ? "text-zinc-900 dark:text-zinc-100"
                : "text-zinc-700 dark:text-zinc-300"
            }`}
          >
            Show only in-stock
            {isInStockActive && (
              <Badge className="ml-2 h-5 bg-amber-500 px-1.5 text-xs text-white hover:bg-amber-500">
                Active
              </Badge>
            )}
          </span>
        </label>
      </div>

      {/* Sort */}
      <div>
        <span className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Sort By
        </span>
        <Select
          value={currentSort}
          onValueChange={(value) => updateParams({ sort: value })}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {SORT_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
