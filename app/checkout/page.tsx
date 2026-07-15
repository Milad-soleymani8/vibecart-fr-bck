"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Ticket, CreditCard, Check } from "lucide-react";

interface CartItem {
  image: string;
  title: string;
  size: string;
  qty: number;
  price: number;
}

const cartItems: CartItem[] = [
  {
    image: "images/products-main/perfume-1.jpg",
    title: "High-End Fragrance Collection for Males",
    size: "300ml",
    qty: 1,
    price: 999,
  },
  {
    image: "images/products-main/perfume-3.jpg",
    title: "High-End Fragrance Collection for Females",
    size: "200ml",
    qty: 1,
    price: 799,
  },
];

const steps = [
  { id: 1, label: "Delivery Address", icon: MapPin },
  { id: 2, label: "Apply Coupon", icon: Ticket },
  { id: 3, label: "Choose Payment", icon: CreditCard },
];

interface AddressForm {
  firstName: string;
  lastName: string;
  phone: string;
  zip: string;
  city: string;
  state: string;
  country: string;
  address1: string;
  address2: string;
}

const initialAddress: AddressForm = {
  firstName: "",
  lastName: "",
  phone: "",
  zip: "",
  city: "",
  state: "",
  country: "Iran",
  address1: "",
  address2: "",
};

const inputClass =
  "w-full rounded-md border border-neutral-300 px-3.5 py-2.5 lg:py-2 text-sm text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-900 focus:border-neutral-900 transition-colors";

const labelClass = "block text-sm font-medium text-neutral-800 mb-1.5 lg:mb-1";

const Stepper: React.FC<{ currentStep: number }> = ({ currentStep }) => {
  return (
    <div className="flex items-center w-full">
      {steps.map((step, i) => {
        const Icon = step.icon;
        const isCompleted = step.id < currentStep;
        const isActive = step.id === currentStep;

        return (
          <React.Fragment key={step.id}>
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <div
                className={`w-6 h-6 xs:w-7 xs:h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                  isCompleted || isActive
                    ? "bg-neutral-900 text-white"
                    : "bg-white text-neutral-800"
                }`}
              >
                {isCompleted ? (
                  <Check size={14} className="sm:hidden" />
                ) : (
                  <Icon size={13} className="sm:hidden" />
                )}
                {isCompleted ? (
                  <Check size={16} className="hidden sm:block" />
                ) : (
                  <Icon size={15} className="hidden sm:block" />
                )}
              </div>
              <span
                className={`hidden sm:inline text-xs sm:text-sm whitespace-nowrap ${
                  isActive
                    ? "text-neutral-900 font-medium"
                    : isCompleted
                      ? "text-neutral-800"
                      : "text-neutral-500"
                }`}
              >
                {step.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className="flex-1 min-w-[8px] sm:min-w-[24px] h-px bg-neutral-300 mx-2 sm:mx-4" />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

const DeliveryAddressForm: React.FC<{
  address: AddressForm;
  onChange: (field: keyof AddressForm, value: string) => void;
  error: string | null;
}> = ({ address, onChange, error }) => {
  return (
    <div>
      <h2 className="font-serif text-xl sm:text-2xl lg:text-xl text-neutral-900">
        Delivery Address
      </h2>

      <div className="mt-4 sm:mt-6 lg:mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-4 sm:gap-x-6 gap-y-4 sm:gap-y-5 lg:gap-y-3">
        <div>
          <label className={labelClass}>First Name</label>
          <input
            value={address.firstName}
            onChange={(e) => onChange("firstName", e.target.value)}
            placeholder="First Name"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Last Name</label>
          <input
            value={address.lastName}
            onChange={(e) => onChange("lastName", e.target.value)}
            placeholder="Last Name"
            className={inputClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label className={labelClass}>Phone Number</label>
          <input
            value={address.phone}
            onChange={(e) => onChange("phone", e.target.value)}
            placeholder="Phone Number"
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Zip Code / Postal Code</label>
          <input
            value={address.zip}
            onChange={(e) => onChange("zip", e.target.value)}
            placeholder="Zip Code / Postal Code"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>City</label>
          <input
            value={address.city}
            onChange={(e) => onChange("city", e.target.value)}
            placeholder="City"
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>State</label>
          <input
            value={address.state}
            onChange={(e) => onChange("state", e.target.value)}
            placeholder="State"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Country</label>
          <input
            value={address.country}
            onChange={(e) => onChange("country", e.target.value)}
            placeholder="Country"
            className={inputClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label className={labelClass}>Address 1</label>
          <input
            value={address.address1}
            onChange={(e) => onChange("address1", e.target.value)}
            placeholder="Address 1"
            className={inputClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label className={labelClass}>Address 2</label>
          <input
            value={address.address2}
            onChange={(e) => onChange("address2", e.target.value)}
            placeholder="Address 2"
            className={inputClass}
          />
        </div>
      </div>

      {error && <p className="mt-3 text-xs sm:text-sm text-red-600">{error}</p>}
    </div>
  );
};

const ApplyCouponStep: React.FC<{
  coupon: string;
  onChangeCoupon: (value: string) => void;
  onApply: () => void;
  applied: boolean;
}> = ({ coupon, onChangeCoupon, onApply, applied }) => {
  return (
    <div className="">
      <h2 className="font-serif text-xl sm:text-2xl lg:text-xl text-neutral-900">
        Apply Coupon
      </h2>

      <div className="mt-4 sm:mt-6 lg:mt-4 flex flex-col sm:flex-row gap-3">
        <input
          value={coupon}
          onChange={(e) => onChangeCoupon(e.target.value)}
          placeholder="Enter coupon code"
          className={`${inputClass} flex-1`}
        />
        <button
          onClick={onApply}
          className="rounded-md bg-neutral-900 text-white text-sm font-semibold px-6 py-2.5 lg:py-2 hover:bg-neutral-800 transition-colors w-full sm:w-auto"
        >
          Apply
        </button>
      </div>

      {applied && (
        <p className="mt-3 text-sm text-emerald-600">
          Coupon applied successfully!
        </p>
      )}
    </div>
  );
};

type PaymentMethod = "cod" | "razorpay";

const ChoosePaymentStep: React.FC<{
  paymentMethod: PaymentMethod | null;
  onChange: (method: PaymentMethod) => void;
}> = ({ paymentMethod, onChange }) => {
  return (
    <div>
      <h2 className="font-serif text-xl sm:text-2xl lg:text-xl text-neutral-900">
        Choose Payment
      </h2>

      <div className="mt-4 sm:mt-6 lg:mt-4 space-y-3">
        <label
          className={`flex items-center gap-3 rounded-md border px-4 py-3.5 lg:py-3 cursor-pointer transition-colors ${
            paymentMethod === "cod"
              ? "border-neutral-900"
              : "border-neutral-300 hover:border-neutral-400"
          }`}
        >
          <input
            type="radio"
            name="payment"
            checked={paymentMethod === "cod"}
            onChange={() => onChange("cod")}
            className="accent-neutral-900 shrink-0"
          />
          <span className="text-sm font-medium text-neutral-800">
            Cash on Delivery (COD)
          </span>
        </label>

        <label
          className={`flex items-center gap-3 rounded-md border px-4 py-3.5 lg:py-3 cursor-pointer transition-colors ${
            paymentMethod === "razorpay"
              ? "border-neutral-900"
              : "border-neutral-300 hover:border-neutral-400"
          }`}
        >
          <input
            type="radio"
            name="payment"
            checked={paymentMethod === "razorpay"}
            onChange={() => onChange("razorpay")}
            className="accent-neutral-900 shrink-0"
          />
          <span className="text-sm font-medium text-neutral-800">
            Razorpay (Card / UPI / Netbanking)
          </span>
        </label>
      </div>
    </div>
  );
};

const OrderSummary: React.FC<{
  paymentMethod: PaymentMethod;
  onPlaceOrder: () => void;
}> = ({ paymentMethod, onPlaceOrder }) => {
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0,
  );
  const discount = 600;
  const total = subtotal - discount;

  return (
    <div className="rounded-lg border border-neutral-200 bg-white shadow-sm p-4 sm:p-5 lg:p-6">
      <h3 className="font-serif text-lg sm:text-xl text-neutral-900">
        Order Summary
      </h3>

      <div className="mt-5 space-y-4">
        {cartItems.map((item, i) => (
          <div key={i} className="flex gap-3">
            <img
              src={item.image}
              alt={item.title}
              className="w-14 h-14 rounded-md object-cover shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm text-neutral-800 leading-snug break-words">
                {item.title}
              </p>
              <p className="text-xs text-neutral-500 mt-1">Size: {item.size}</p>
              <p className="text-xs text-neutral-500">Qty: {item.qty}</p>
              <p className="text-sm font-medium text-neutral-900 mt-1">
                $ {item.price.toFixed(2)}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 pt-4 border-t border-neutral-200 space-y-2 text-sm">
        <div className="flex items-center justify-between text-neutral-700 gap-2">
          <span>Subtotal ({cartItems.length} Items):</span>
          <span className="shrink-0">$ {subtotal.toFixed(2)}</span>
        </div>
        <div className="flex items-center justify-between text-emerald-600 gap-2">
          <span>Cart Discount:</span>
          <span className="shrink-0">- $ {discount.toFixed(2)}</span>
        </div>
        <div className="flex items-center justify-between text-emerald-600 gap-2">
          <span className="text-neutral-700">Shipping Charges:</span>
          <span className="shrink-0">Free</span>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-neutral-200 flex items-center justify-between gap-2">
        <span className="font-semibold text-neutral-900">Total:</span>
        <span className="font-semibold text-neutral-900 shrink-0">
          $ {total.toFixed(2)}
        </span>
      </div>

      <button
        onClick={onPlaceOrder}
        className="mt-5 w-full rounded-md bg-neutral-900 text-white text-sm font-medium py-3 hover:bg-neutral-800 transition-colors"
      >
        Place Order {paymentMethod === "cod" ? "with COD" : "with Razorpay"}
      </button>
    </div>
  );
};

const CheckoutPage: React.FC = () => {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [address, setAddress] = useState<AddressForm>(initialAddress);
  const [addressError, setAddressError] = useState<string | null>(null);
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | null>(
    null,
  );

  const showSummary = currentStep === 3 && !!paymentMethod;

  // Controls the fade/slide-in animation for the order summary panel.
  const [summaryMounted, setSummaryMounted] = useState(false);
  useEffect(() => {
    if (showSummary) {
      const timer = setTimeout(() => setSummaryMounted(true), 20);
      return () => clearTimeout(timer);
    }
    setSummaryMounted(false);
  }, [showSummary]);

  const handleAddressChange = (field: keyof AddressForm, value: string) => {
    setAddress((prev) => ({ ...prev, [field]: value }));
    if (addressError) setAddressError(null);
  };

  const handleApplyCoupon = () => {
    setCouponApplied(true);
  };

  const handleSelectPayment = (method: PaymentMethod) => {
    setPaymentMethod(method);
  };

  const handlePrevious = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleContinue = () => {
    // if (currentStep === 1) {
    //   const required: (keyof AddressForm)[] = [
    //     "firstName",
    //     "lastName",
    //     "phone",
    //     "zip",
    //     "city",
    //     "address1",
    //   ];
    //   const missing = required.some((field) => !address[field].trim());
    //   if (missing) {
    //     setAddressError(
    //       "Please fill in all required fields before continuing.",
    //     );
    //     return;
    //   }
    // }
    setCurrentStep((prev) => Math.min(prev + 1, 3));
  };

  const handlePlaceOrder = () => {
    router.push("/order");
  };

  return (
    <div className="w-full min-h-screen bg-white">
      <div className="w-full min-h-screen max-w-7xl bg-neutral-100 mx-auto rounded-none sm:rounded-lg py-5 sm:py-8 lg:py-8 px-3.5 sm:px-6 lg:px-10">
        <h1 className="text-center font-serif text-lg sm:text-xl lg:text-2xl tracking-wide text-neutral-900 mb-5 sm:mb-8 lg:mb-6">
          CHECKOUT
        </h1>

        <div
          className={
            showSummary
              ? "grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6 sm:gap-8 items-start"
              : "max-w-3xl mx-auto"
          }
        >
          <div>
            <div className="mb-4 sm:mb-6 lg:mb-4">
              <Stepper currentStep={currentStep} />
            </div>

            <div className="rounded-lg border border-neutral-200 bg-white shadow-sm p-4 sm:p-6 lg:p-6">
              {currentStep === 1 && (
                <DeliveryAddressForm
                  address={address}
                  onChange={handleAddressChange}
                  error={addressError}
                />
              )}
              {currentStep === 2 && (
                <ApplyCouponStep
                  coupon={coupon}
                  onChangeCoupon={setCoupon}
                  onApply={handleApplyCoupon}
                  applied={couponApplied}
                />
              )}
              {currentStep === 3 && (
                <ChoosePaymentStep
                  paymentMethod={paymentMethod}
                  onChange={handleSelectPayment}
                />
              )}
            </div>

            <div className="mt-4 flex flex-col-reverse sm:flex-row items-center justify-between gap-3">
              {currentStep > 1 ? (
                <button
                  onClick={handlePrevious}
                  className="rounded-md border border-neutral-300 text-sm font-medium text-neutral-800 px-6 py-2.5 lg:py-2 hover:bg-neutral-100 transition-colors w-full sm:w-auto"
                >
                  Previous
                </button>
              ) : (
                <span className="hidden sm:block" />
              )}

              {currentStep < 3 && (
                <button
                  onClick={handleContinue}
                  className="rounded-md bg-neutral-900 text-white text-sm font-semibold px-6 py-2.5 lg:py-2 hover:bg-neutral-800 transition-colors w-full sm:w-auto"
                >
                  Continue
                </button>
              )}
            </div>
          </div>

          {showSummary && paymentMethod && (
            <div
              className={`lg:sticky lg:top-8 transition-all duration-500 ease-in ${
                summaryMounted
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              <OrderSummary
                paymentMethod={paymentMethod}
                onPlaceOrder={handlePlaceOrder}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
