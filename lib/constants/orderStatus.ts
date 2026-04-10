import {
  Package,
  Truck,
  XCircle,
  CreditCard,
  type LucideIcon,
} from "lucide-react";

// ============================================
// Order Status Types
// ============================================
// Các trạng thái hợp lệ của đơn hàng trong hệ thống

export type OrderStatusValue = "paid" | "shipped" | "delivered" | "cancelled";

// ============================================
// Order Status Configuration Interface
// ============================================
// Interface định nghĩa cấu trúc config của mỗi status

export interface OrderStatusConfig {
  /** The status value/key */
  value: OrderStatusValue;
  /** Display label */
  label: string;
  /** Badge color classes (combined bg + text) */
  color: string;
  /** Lucide icon component */
  icon: LucideIcon;
  /** Emoji for AI/chat display */
  emoji: string;
  /** Icon text color for widgets */
  iconColor: string;
  /** Icon background color for widgets */
  iconBgColor: string;
}

// ============================================
// Central Order Status Configuration
// ============================================
// File config trung tâm chứa thông tin UI của từng trạng thái

export const ORDER_STATUS_CONFIG: Record<OrderStatusValue, OrderStatusConfig> =
  {
    paid: {
      value: "paid",
      label: "Paid",
      color: "bg-green-100 text-green-800",
      icon: CreditCard,
      emoji: "✅",
      iconColor: "text-emerald-600 dark:text-emerald-400",
      iconBgColor: "bg-emerald-100 dark:bg-emerald-900/30",
    },

    shipped: {
      value: "shipped",
      label: "Shipped",
      color: "bg-blue-100 text-blue-800",
      icon: Truck,
      emoji: "📦",
      iconColor: "text-blue-600 dark:text-blue-400",
      iconBgColor: "bg-blue-100 dark:bg-blue-900/30",
    },

    delivered: {
      value: "delivered",
      label: "Delivered",
      color: "bg-zinc-100 text-zinc-800",
      icon: Package,
      emoji: "🎉",
      iconColor: "text-emerald-600 dark:text-emerald-400",
      iconBgColor: "bg-emerald-100 dark:bg-emerald-900/30",
    },

    cancelled: {
      value: "cancelled",
      label: "Cancelled",
      color: "bg-red-100 text-red-800",
      icon: XCircle,
      emoji: "❌",
      iconColor: "text-red-600 dark:text-red-400",
      iconBgColor: "bg-red-100 dark:bg-red-900/30",
    },
  };

// ============================================
// Derived Constants
// ============================================
// Tạo các constant phụ từ ORDER_STATUS_CONFIG

/** All valid order status values */
export const ORDER_STATUS_VALUES = Object.keys(
  ORDER_STATUS_CONFIG,
) as OrderStatusValue[];

// ============================================
// Admin Order Tabs
// ============================================
// Tabs dùng để filter đơn hàng trong admin dashboard

export const ORDER_STATUS_TABS = [
  { value: "all", label: "All" },
  ...ORDER_STATUS_VALUES.map((value) => ({
    value,
    label: ORDER_STATUS_CONFIG[value].label,
  })),
] as const;

// ============================================
// Sanity Schema Format
// ============================================
// Format tương thích với options.list của Sanity CMS

export const ORDER_STATUS_SANITY_LIST = ORDER_STATUS_VALUES.map((value) => ({
  title: ORDER_STATUS_CONFIG[value].label,
  value,
}));

// ============================================
// Helper Functions
// ============================================

/** Get order status config with fallback to "paid" */
export const getOrderStatus = (
  status: string | null | undefined,
  // Đây là kiểu dữ liệu trả về (return type).Hàm này luôn phải trả về object dạng: OrderStatusConfig
): OrderStatusConfig =>
  // Đây gọi là type assertion trong TypeScript.(hãy coi biến status là kiểu OrderStatusValue)
  ORDER_STATUS_CONFIG[status as OrderStatusValue] ?? ORDER_STATUS_CONFIG.paid;

/** Get emoji display for status (for AI/chat) */
export const getOrderStatusEmoji = (
  status: string | null | undefined,
): string => {
  const config = getOrderStatus(status);
  return `${config.emoji} ${config.label}`;
};
