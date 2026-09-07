"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";

import {
  useTotalPrice,
  useTotalItems,
  useCartActions,
} from "@/lib/store/cart-store-provider";
import { Skeleton } from "@/components/ui/skeleton";

interface CartSummaryProps {
  hasStockIssues?: boolean;
}
export function CartSummary({ hasStockIssues = false }: CartSummaryProps) {
  const totalPrice = useTotalPrice();
  const totalItems = useTotalItems();
  const { closeCart } = useCartActions();

  if (totalItems === 0) return null;
  if (!totalPrice) return <Skeleton />;
  return (
    <div className="border-t p-4 border-zinc-200 dark:border-zinc-800">
      <div className="flex justify-between text-base font-semibold text-zinc-900 dark:text-zinc-100">
        <span>Subtotal</span>
        <span>{formatPrice(totalPrice)}</span>
      </div>
      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
        Shipping calculated at checkout
      </p>
      <div className="mt-4">
        {hasStockIssues ? (
          <Button disabled className="w-full">
            Resolve stock issues to checkout
          </Button>
        ) : (
          <Button asChild className="w-full">
            <Link href="/checkout" onClick={closeCart}>
              Checkout
            </Link>
          </Button>
        )}
      </div>
      <div className="mt-2 text-center">
        <Link
          href="/"
          className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
        >
          Continue Shopping →
        </Link>
      </div>
    </div>
  );
}
