import { ORDER_STATUS_SANITY_LIST } from "@/lib/constants/orderStatus";
import { BasketIcon } from "@sanity/icons";
import { defineArrayMember, defineField, defineType } from "sanity";

// =====================================
// Order Schema
// Dùng để định nghĩa cấu trúc dữ liệu đơn hàng
// trong Sanity CMS cho hệ thống ecommerce
// =====================================
export const orderType = defineType({
  // ===== Basic document information =====
  // name: tên internal để query dữ liệu
  // title: tên hiển thị trong Sanity Studio
  // type: document nghĩa là record độc lập trong database
  // icon: icon hiển thị trong CMS
  name: "order",
  title: "Order",
  type: "document",
  icon: BasketIcon,

  groups: [
    { name: "details", title: "Order Details", default: true },
    { name: "customer", title: "Customer" },
    { name: "payment", title: "Payment" },
  ],

  fields: [
    // Order number - mã đơn hàng
    defineField({
      name: "orderNumber",
      type: "string",
      group: "details",
      readOnly: true,
      validation: (rule) => [rule.required().error("Order number is required")],
    }),

    // ===== Order items =====
    // Danh sách sản phẩm trong đơn hàng
    defineField({
      name: "items",
      type: "array",
      group: "details",
      of: [
        defineArrayMember({
          type: "object",

          // Mỗi item gồm product, quantity và price tại thời điểm mua
          fields: [
            defineField({
              name: "product",
              type: "reference",
              to: [{ type: "product" }],
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "quantity",
              type: "number",
              initialValue: 1,
              validation: (rule) => rule.required().min(1),
            }),
            defineField({
              name: "priceAtPurchase",
              type: "number",
              description: "Price at time of purchase",
              validation: (rule) => rule.required(),
            }),
          ],

          // Cấu hình hiển thị item trong Sanity Studio
          preview: {
            select: {
              title: "product.name",
              quantity: "quantity",
              price: "priceAtPurchase",
              media: "product.images.0",
            },
            prepare({ title, quantity, price, media }) {
              return {
                title: title ?? "Product",
                subtitle: `Qty: ${quantity} • £${price}`,
                media,
              };
            },
          },
        }),
      ],
    }),

    // Tổng tiền của đơn hàng
    defineField({
      name: "total",
      type: "number",
      group: "details",
      readOnly: true,
      description: "Total order amount in GBP",
    }),

    // ===== Order status =====
    // Trạng thái đơn hàng (paid, shipped, cancelled...)
    defineField({
      name: "status",
      type: "string",
      group: "details",
      initialValue: "paid",
      options: {
        list: ORDER_STATUS_SANITY_LIST,
        layout: "radio",
      },
    }),

    // ===== Customer information =====
    // Liên kết với customer schema
    defineField({
      name: "customer",
      type: "reference",
      to: [{ type: "customer" }],
      group: "customer",
      description: "Reference to the customer record",
    }),

    // Clerk user ID (authentication)
    defineField({
      name: "clerkUserId",
      type: "string",
      group: "customer",
      readOnly: true,
      description: "Clerk user ID",
    }),

    // Email của khách hàng
    defineField({
      name: "email",
      type: "string",
      group: "customer",
      readOnly: true,
    }),

    // ===== Shipping address =====
    // Thông tin địa chỉ giao hàng
    defineField({
      name: "address",
      type: "object",
      group: "customer",
      fields: [
        defineField({ name: "name", type: "string", title: "Full Name" }),
        defineField({ name: "line1", type: "string", title: "Address Line 1" }),
        defineField({ name: "line2", type: "string", title: "Address Line 2" }),
        defineField({ name: "city", type: "string" }),
        defineField({ name: "postcode", type: "string", title: "Postcode" }),
        defineField({ name: "country", type: "string" }),
      ],
    }),

    // ===== Payment information =====
    // ID giao dịch Stripe
    defineField({
      name: "stripePaymentId",
      type: "string",
      group: "payment",
      readOnly: true,
      description: "Stripe payment intent ID",
    }),

    // Thời gian tạo đơn hàng
    defineField({
      name: "createdAt",
      type: "datetime",
      group: "details",
      readOnly: true,
      initialValue: () => new Date().toISOString(),
    }),
  ],

  // ===== Preview configuration =====
  // Cách order hiển thị trong danh sách Sanity Studio
  preview: {
    select: {
      orderNumber: "orderNumber",
      email: "email",
      total: "total",
      status: "status",
    },
    prepare({ orderNumber, email, total, status }) {
      return {
        title: `Order ${orderNumber ?? "N/A"}`,
        subtitle: `${email ?? "No email"} • £${total ?? 0} • ${status ?? "paid"}`,
      };
    },
  },

  // ===== Order sorting =====
  // Cho phép sort trong Sanity Studio
  orderings: [
    {
      title: "Newest First",
      name: "createdAtDesc",
      by: [{ field: "createdAt", direction: "desc" }],
    },
  ],
});
