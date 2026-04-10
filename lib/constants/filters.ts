// ============================================
// Product Attribute Constants
// Shared between frontend filters and Sanity schema
// ============================================
// File này chứa các hằng số (constants) dùng chung cho:
// - Frontend filter (lọc sản phẩm)
// - Sanity CMS schema
// - Validation và TypeScript typing

// ===== Product Color Options =====
// Danh sách màu sắc của sản phẩm
// value: giá trị lưu trong database
// label: giá trị hiển thị trên UI
export const COLORS = [
  { value: "black", label: "Black" },
  { value: "white", label: "White" },
  { value: "oak", label: "Oak" },
  { value: "walnut", label: "Walnut" },
  { value: "grey", label: "Grey" },
  { value: "natural", label: "Natural" },
] as const;

// ===== Product Material Options =====
// Danh sách chất liệu của sản phẩm nội thất
export const MATERIALS = [
  { value: "wood", label: "Wood" },
  { value: "metal", label: "Metal" },
  { value: "fabric", label: "Fabric" },
  { value: "leather", label: "Leather" },
  { value: "glass", label: "Glass" },
] as const;

// ===== Product Sort Options =====
// Các kiểu sắp xếp sản phẩm trong product listing page
export const SORT_OPTIONS = [
  { value: "name", label: "Name (A-Z)" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "relevance", label: "Relevance" },
] as const;

// ============================================
// Type exports (TypeScript types)
// ============================================
// Tạo type tự động từ các constant phía trên
// giúp đảm bảo type an toàn khi dùng filter

export type ColorValue = (typeof COLORS)[number]["value"];
export type MaterialValue = (typeof MATERIALS)[number]["value"];
export type SortValue = (typeof SORT_OPTIONS)[number]["value"];

// ============================================
// Sanity Schema Format Exports
// Format compatible with Sanity's options.list
// ============================================
// Chuyển đổi constants sang format mà Sanity yêu cầu

/** Colors formatted for Sanity schema options.list */
export const COLORS_SANITY_LIST = COLORS.map(({ value, label }) => ({
  title: label,
  value,
}));

/** Materials formatted for Sanity schema options.list */
export const MATERIALS_SANITY_LIST = MATERIALS.map(({ value, label }) => ({
  title: label,
  value,
}));

// ============================================
// Validation helpers
// Dùng cho Zod hoặc server validation
// ============================================

/** Color values array for zod enums or validation */
export const COLOR_VALUES = COLORS.map((c) => c.value) as [
  ColorValue,
  ...ColorValue[],
];

/** Material values array for zod enums or validation */
export const MATERIAL_VALUES = MATERIALS.map((m) => m.value) as [
  MaterialValue,
  ...MaterialValue[],
];
