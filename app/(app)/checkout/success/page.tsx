import { redirect } from "next/navigation";
import { getCheckoutSession } from "@/lib/actions/checkout";
import { SuccessClient } from "@/app/(app)/checkout/success/SuccessClient";

interface SuccessPageProps {
  searchParams: Promise<{ session_id?: string }>;
}
export const metadata = {
  title: "Order Confirmed | Furniture Shop",
  description: "Your order has been placed successfully",
};

export default async function SuccessPage({ searchParams }: SuccessPageProps) {
  const params = await searchParams;
  const sectionId = params.session_id;
  if (!sectionId) {
    redirect("/");
  }
  //   xác thực đơn hàng phía server
  const result = await getCheckoutSession(sectionId);
  if (!result.success || !result.session) {
    redirect("/");
  }
  return <SuccessClient session={result.session} />;
}
