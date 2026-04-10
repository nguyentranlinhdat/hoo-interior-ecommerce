import {
  COLORS_SANITY_LIST,
  MATERIALS_SANITY_LIST,
} from "@/lib/constants/filters";
import { PackageIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

// =====================================
// Product Schema
// Định nghĩa cấu trúc dữ liệu sản phẩm
// dùng cho hệ thống ecommerce nội thất
// =====================================
export const productType = defineType({
  // ===== Basic document information =====
  // name: tên internal để query
  // title: tên hiển thị trong CMS
  // type: document nghĩa là record độc lập
  // icon: icon hiển thị trong Sanity Studio
  name: "product",
  title: "Product",
  type: "document",
  icon: PackageIcon,

  // ===== Groups =====
  // Chia field thành các tab trong Sanity Studio
  groups: [
    { name: "details", title: "Details", default: true },
    { name: "media", title: "Media" },
    { name: "inventory", title: "Inventory" },
  ],

  fields: [
    // ===== Product basic information =====
    defineField({
      name: "name",
      type: "string",
      group: "details",
      validation: (rule) => [rule.required().error("Product name is required")],
    }),

    // Slug dùng để tạo URL cho product page
    defineField({
      name: "slug",
      type: "slug",
      group: "details",
      options: {
        source: "name",
        maxLength: 96,
      },
      validation: (rule) => [
        rule.required().error("Slug is required for URL generation"),
      ],
    }),

    // Mô tả sản phẩm
    defineField({
      name: "description",
      type: "text",
      group: "details",
      rows: 4,
      description: "Product description",
    }),

    // Giá sản phẩm
    defineField({
      name: "price",
      type: "number",
      group: "details",
      description: "Price in GBP (e.g., 599.99)",
      validation: (rule) => [
        rule.required().error("Price is required"),
        rule.positive().error("Price must be a positive number"),
      ],
    }),

    // ===== Category reference =====
    // Liên kết product với category schema
    defineField({
      name: "category",
      type: "reference",
      to: [{ type: "category" }],
      group: "details",
      validation: (rule) => [rule.required().error("Category is required")],
    }),

    // ===== Product filters =====
    // Dùng cho filter ở product listing page
    defineField({
      name: "material",
      type: "string",
      group: "details",
      options: {
        list: MATERIALS_SANITY_LIST,
        layout: "radio",
      },
    }),

    defineField({
      name: "color",
      type: "string",
      group: "details",
      options: {
        list: COLORS_SANITY_LIST,
        layout: "radio",
      },
    }),

    // Kích thước sản phẩm
    defineField({
      name: "dimensions",
      type: "string",
      group: "details",
      description: 'e.g., "120cm x 80cm x 75cm"',
    }),

    // ===== Product images =====
    // Danh sách ảnh sản phẩm
    defineField({
      name: "images",
      type: "array",
      group: "media",
      of: [
        {
          type: "image",
          options: {
            hotspot: true,
          },
        },
      ],
      validation: (rule) => [
        rule.min(1).error("At least one image is required"),
      ],
    }),

    // ===== Inventory management =====
    // Số lượng tồn kho
    defineField({
      name: "stock",
      type: "number",
      group: "inventory",
      initialValue: 0,
      description: "Number of items in stock",
      validation: (rule) => [
        rule.min(0).error("Stock cannot be negative"),
        rule.integer().error("Stock must be a whole number"),
      ],
    }),

    // Product nổi bật (dùng cho homepage)
    defineField({
      name: "featured",
      type: "boolean",
      group: "inventory",
      initialValue: false,
      description: "Show on homepage and promotions",
    }),

    // Sản phẩm cần lắp ráp hay không
    defineField({
      name: "assemblyRequired",
      type: "boolean",
      group: "inventory",
      initialValue: false,
      description: "Does this product require assembly?",
    }),
  ],

  // ===== Preview configuration =====
  // Cách product hiển thị trong Sanity Studio
  preview: {
    select: {
      title: "name",
      subtitle: "category.title",
      media: "images.0",
      price: "price",
    },
    prepare({ title, subtitle, media, price }) {
      return {
        title,
        subtitle: `${subtitle ? subtitle + " • " : ""}£${price ?? 0}`,
        media,
      };
    },
  },
});
