import { TagIcon } from "@sanity/icons";
import React from "react";
import { defineField, defineType } from "sanity";

export const categoryType = defineType({
  name: "category",
  title: "Category",
  type: "document",
  icon: TagIcon,
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => [
        rule.required().error("Category title is required"),
      ],
    }),
    // Field Slug (dùng để tạo URL)
    defineField({
      name: "slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (rule) => [
        rule.required().error("Slug is required for URL generation"),
      ],
    }),
    defineField({
      name: "image",
      type: "image",
      options: {
        // Cho phép crop focus vào phần quan trọng của ảnh
        hotspot: true,
      },
      description: "Category thumbnail image",
    }),
  ],
  // Cấu hình cách hiển thị category trong danh sách của Sanity Studio

  preview: {
    select: {
      title: "title",
      media: "image",
    },
  },
});
