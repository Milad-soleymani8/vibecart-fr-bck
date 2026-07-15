"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

interface OrderItem {
  image: string;
  title: string;
  size: string;
  qty: number;
  price: number;
  mrp: number;
  discountPct: number;
}

const orderItems: OrderItem[] = [
  {
    image: "images/products-main/perfume-1.jpg",
    title: "High-end fragrance collection for Males",
    size: "300 ml",
    qty: 1,
    price: 320,
    mrp: 368,
    discountPct: 29,
  },
  {
    image: "images/products-main/perfume-3.jpg",
    title: "High-end fragrance collection for Females",
    size: "300 ml",
    qty: 1,
    price: 520,
    mrp: 770,
    discountPct: 19,
  },
];

const order = {
  customerName: "Fatimah",
  orderId: "VC-451678",
  orderNumber: "VC-451678",
  date: "Nov 26, 2026",
  email: "fatimah@test.com",
  total: 404.0,
  payment: "Cash on delivery (COD)",
  address: {
    name: "Fatimah",
    phone: "09123456789",
    line1: "450 Maldon Rd",
    line2: "Anchorage, Alabama",
    zip: "99504",
    country: "United States",
  },
  bill: {
    totalMrp: 468,
    totalDiscount: 134,
    shipping: 50,
    codCharges: 20,
    subtotal: 404,
  },
};

const orderDetailFields = [
  { label: "Order Number", value: order.orderNumber },
  { label: "Date", value: order.date },
  { label: "Email", value: order.email },
  { label: "Total", value: `$${order.total.toFixed(2)}` },
  { label: "Payment", value: order.payment },
];

const OrderDetailsBar: React.FC = () => {
  return (
    <div className="rounded-lg border border-neutral-200 bg-white overflow-hidden">
      <div className="grid grid-cols-2 sm:grid-cols-5 divide-x divide-y sm:divide-y-0 divide-neutral-200">
        {orderDetailFields.map((field, i) => (
          <div
            key={field.label}
            className={`px-4 sm:px-5 py-3.5 sm:py-4 ${
              i === orderDetailFields.length - 1 &&
              orderDetailFields.length % 2 !== 0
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

const AddressBox: React.FC = () => {
  const { name, phone, line1, line2, zip, country } = order.address;
  return (
    <div className="rounded-lg bg-emerald-50 px-5 py-5 sm:px-6 sm:py-6">
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <p className="font-semibold text-neutral-900">{name}</p>
        <p className="text-sm text-neutral-700">{phone}</p>
      </div>
      <div className="mt-3 space-y-0.5 text-sm text-neutral-700">
        <p>{line1}</p>
        <p>{line2}</p>
        <p>ZipCode: {zip}</p>
        <p>{country}</p>
      </div>
    </div>
  );
};

const ItemsBox: React.FC = () => {
  const itemsTotal = orderItems.reduce(
    (sum, item) => sum + item.mrp * item.qty,
    0,
  );

  return (
    <div className="rounded-lg border border-neutral-200 bg-white p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-neutral-900">
          {orderItems.length} {orderItems.length === 1 ? "Item" : "Items"}
        </h3>
        <span className="font-semibold text-neutral-900">
          ${itemsTotal.toFixed(0)}
        </span>
      </div>

      <div className="mt-5 space-y-5">
        {orderItems.map((item, i) => (
          <div key={i} className="flex gap-3.5">
            <img
              src={item.image}
              alt={item.title}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-md object-cover shrink-0"
            />
            <div className="min-w-0">
              <p className="text-sm font-medium text-neutral-900 leading-snug">
                {item.title}
              </p>
              <p className="text-xs text-neutral-500 mt-1">
                {item.size} &bull; Qty {item.qty}
              </p>
              <p className="text-sm mt-1.5 flex items-center gap-2 flex-wrap">
                <span className="font-semibold text-neutral-900">
                  ${item.price}
                </span>
                <span className="text-neutral-400 line-through">
                  ${item.mrp}
                </span>
                <span className="text-emerald-600 font-medium text-xs">
                  {item.discountPct}% OFF
                </span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const BillDetails: React.FC = () => {
  const { totalMrp, totalDiscount, shipping, codCharges, subtotal } =
    order.bill;

  return (
    <div className="rounded-lg bg-emerald-50 p-5 sm:p-6 lg:sticky lg:top-8">
      <h3 className="font-serif text-lg sm:text-xl text-neutral-900">
        Bill Details
      </h3>

      <div className="mt-4 space-y-2.5 text-sm">
        <div className="flex items-center justify-between text-neutral-700">
          <span>Total MRP</span>
          <span className="text-neutral-900">${totalMrp}</span>
        </div>
        <div className="flex items-center justify-between text-emerald-600">
          <span>Total Discount</span>
          <span>&minus;${totalDiscount}</span>
        </div>
        <div className="flex items-center justify-between text-neutral-700">
          <span>Shipping</span>
          <span className="text-neutral-900">${shipping}</span>
        </div>
        <div className="flex items-center justify-between text-neutral-700">
          <span>COD Charges</span>
          <span className="text-neutral-900">${codCharges}</span>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-emerald-200 flex items-center justify-between">
        <span className="font-semibold text-neutral-900">Subtotal</span>
        <span className="font-semibold text-neutral-900">${subtotal}</span>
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

const OrderSuccessPage: React.FC = () => {
  const router = useRouter();

  return (
    <div className="w-full min-h-screen bg-neutral-100 py-6 sm:py-10 px-3.5 sm:px-6">
      <div className="w-full max-w-5xl mx-auto rounded-xl border border-neutral-200 bg-white shadow-sm p-5 sm:p-8 lg:p-10">
        {/* Back link */}
        <button
          onClick={() => router.push("/")}
          className="inline-flex items-center gap-1.5 text-sm text-neutral-600 hover:text-neutral-900 transition-colors"
        >
          <ArrowLeft size={16} />
          Home
        </button>

        {/* Heading */}
        <div className="text-center mt-6 sm:mt-8">
          <h1 className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-neutral-900 tracking-tight">
            THANK YOU {order.customerName}
          </h1>
          <p className="mt-2 text-sm text-neutral-500">
            Order ID: {order.orderId}
          </p>
        </div>

        {/* Order details bar */}
        <div className="mt-6 sm:mt-8">
          <OrderDetailsBar />
        </div>

        {/* Main content */}
        <div className="mt-6 sm:mt-8 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 sm:gap-8 items-start">
          <div className="space-y-6">
            <ConfirmedMessage />
            <AddressBox />
            <ItemsBox />
          </div>

          <BillDetails />
        </div>
      </div>
    </div>
  );
};

export default OrderSuccessPage;
