"use client";
import React, { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { useOrder } from "@/hooks/useOrders";
import type { Order } from "@/types/order";

const OrderDetailsBar: React.FC<{ order: Order }> = ({ order }) => {
  const fields = [
    { label: "Order Number", value: order.orderNumber },
    { label: "Date", value: new Date(order.createdAt).toLocaleDateString() },
    { label: "Email", value: order.shippingEmail },
    { label: "Total", value: `$${order.total.toFixed(2)}` },
    {
      label: "Payment",
      value:
        order.paymentMethod === "COD"
          ? "Cash on delivery (COD)"
          : "Online Payment",
    },
  ];

  return (
    <div className="rounded-lg border border-neutral-200 bg-white overflow-hidden">
      <div className="grid grid-cols-2 sm:grid-cols-5 divide-x divide-y sm:divide-y-0 divide-neutral-200">
        {fields.map((field, i) => (
          <div
            key={field.label}
            className={`px-4 sm:px-5 py-3.5 sm:py-4 ${
              i === fields.length - 1 && fields.length % 2 !== 0
                ? "col-span-2 sm:col-span-1"
                : ""
            }`}
          >
            <p className="text-xs font-medium text-neutral-500">
              {field.label}
            </p>
            <p className="mt-1 text-sm text-neutral-900 truncate">
              {field.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

const ConfirmedMessage: React.FC = () => {
  return (
    <div className="flex items-start gap-3">
      <CheckCircle2
        className="shrink-0 text-emerald-600 mt-0.5"
        size={26}
        strokeWidth={1.75}
      />
      <div>
        <h2 className="font-serif text-lg sm:text-xl text-neutral-900">
          Your Order Is Confirmed
        </h2>
        <p className="mt-1 text-sm text-neutral-600">
          Your order will be delivered within 2&ndash;3 business days to the
          address below.
        </p>
      </div>
    </div>
  );
};

const AddressBox: React.FC<{ order: Order }> = ({ order }) => {
  return (
    <div className="rounded-lg bg-emerald-50 px-5 py-5 sm:px-6 sm:py-6">
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <p className="font-semibold text-neutral-900">
          {order.shippingFirstName} {order.shippingLastName}
        </p>
        <p className="text-sm text-neutral-700">{order.shippingPhone}</p>
      </div>
      <div className="mt-3 space-y-0.5 text-sm text-neutral-700">
        <p>{order.shippingAddress1}</p>
        {order.shippingAddress2 && <p>{order.shippingAddress2}</p>}
        <p>
          {order.shippingCity}, {order.shippingState}
        </p>
        <p>ZipCode: {order.shippingZipCode}</p>
        <p>{order.shippingCountry}</p>
      </div>
    </div>
  );
};

const ItemsBox: React.FC<{ order: Order }> = ({ order }) => {
  return (
    <div className="rounded-lg border border-neutral-200 bg-white p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-neutral-900">
          {order.items.length} {order.items.length === 1 ? "Item" : "Items"}
        </h3>
        <span className="font-semibold text-neutral-900">
          ${order.subtotal.toFixed(0)}
        </span>
      </div>

      <div className="mt-5 space-y-5">
        {order.items.map((item) => {
          const image = item.variant.product.images[0]?.image;
          const discountPct = item.variant.discountPercent;

          return (
            <div key={item.id} className="flex gap-3.5">
              {image && (
                <img
                  src={image}
                  alt={item.productTitle}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-md object-cover shrink-0"
                />
              )}
              <div className="min-w-0">
                <p className="text-sm font-medium text-neutral-900 leading-snug">
                  {item.productTitle}
                </p>
                <p className="text-xs text-neutral-500 mt-1">
                  {item.variantName} &bull; Qty {item.quantity}
                </p>
                <p className="text-sm mt-1.5 flex items-center gap-2 flex-wrap">
                  <span className="font-semibold text-neutral-900">
                    ${item.unitPrice.toFixed(2)}
                  </span>
                  {item.variant.originalPrice > item.unitPrice && (
                    <span className="text-neutral-400 line-through">
                      ${item.variant.originalPrice.toFixed(2)}
                    </span>
                  )}
                  {discountPct > 0 && (
                    <span className="text-emerald-600 font-medium text-xs">
                      {discountPct}% OFF
                    </span>
                  )}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const BillDetails: React.FC<{ order: Order }> = ({ order }) => {
  const totalMrp = order.items.reduce(
    (sum, item) => sum + item.variant.originalPrice * item.quantity,
    0,
  );

  return (
    <div className="rounded-lg bg-emerald-50 p-5 sm:p-6 lg:sticky lg:top-8">
      <h3 className="font-serif text-lg sm:text-xl text-neutral-900">
        Bill Details
      </h3>

      <div className="mt-4 space-y-2.5 text-sm">
        <div className="flex items-center justify-between text-neutral-700">
          <span>Total MRP</span>
          <span className="text-neutral-900">${totalMrp.toFixed(2)}</span>
        </div>
        {order.discount > 0 && (
          <div className="flex items-center justify-between text-emerald-600">
            <span>Total Discount</span>
            <span>&minus;${order.discount.toFixed(2)}</span>
          </div>
        )}
        <div className="flex items-center justify-between text-neutral-700">
          <span>Shipping</span>
          <span className="text-neutral-900">
            {order.shippingCost > 0
              ? `$${order.shippingCost.toFixed(2)}`
              : "Free"}
          </span>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-emerald-200 flex items-center justify-between">
        <span className="font-semibold text-neutral-900">Total</span>
        <span className="font-semibold text-neutral-900">
          ${order.total.toFixed(2)}
        </span>
      </div>

      <button
        onClick={() => (window.location.href = "/")}
        className="mt-5 w-full rounded-md bg-neutral-900 text-white text-sm font-medium py-3 hover:bg-neutral-800 transition-colors"
      >
        Continue Shopping
      </button>
    </div>
  );
};

const OrderSuccessContent: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const orderId = searchParams.get("id") ?? "";

  const { data: order, isLoading, isError } = useOrder(orderId);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-neutral-500">Loading...</p>
      </div>
    );
  }

  if (isError || !order) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-neutral-500">Order not found.</p>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-neutral-100 py-6 sm:py-10 px-3.5 sm:px-6">
      <div className="w-full max-w-5xl mx-auto rounded-xl border border-neutral-200 bg-white shadow-sm p-5 sm:p-8 lg:p-10">
        <button
          onClick={() => router.push("/")}
          className="inline-flex items-center gap-1.5 text-sm text-neutral-600 hover:text-neutral-900 transition-colors"
        >
          <ArrowLeft size={16} />
          Home
        </button>

        <div className="text-center mt-6 sm:mt-8">
          <h1 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-neutral-900 tracking-tight">
            THANK YOU {order.shippingFirstName}
          </h1>
          <p className="mt-2 text-sm text-neutral-500">
            Order ID: {order.orderNumber}
          </p>
        </div>

        <div className="mt-6 sm:mt-8">
          <OrderDetailsBar order={order} />
        </div>

        <div className="mt-6 sm:mt-8 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 sm:gap-8 items-start">
          <div className="space-y-6">
            <ConfirmedMessage />
            <AddressBox order={order} />
            <ItemsBox order={order} />
          </div>

          <BillDetails order={order} />
        </div>
      </div>
    </div>
  );
};

export default function OrderSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <p className="text-sm text-neutral-500">Loading...</p>
        </div>
      }
    >
      <OrderSuccessContent />
    </Suspense>
  );
}
