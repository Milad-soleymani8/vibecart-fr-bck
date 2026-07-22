"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Ticket, CreditCard, Check, Plus } from "lucide-react";
import { toast } from "sonner";
import { useCartSummary } from "@/hooks/useCart";
import { useAddresses, useCreateAddress } from "@/hooks/useAddresses";
import { useApplyCoupon } from "@/hooks/useCoupon";
import { useCheckout } from "@/hooks/useCheckout";
import type { Address, AddressPayload } from "@/types/address";
import type { PaymentMethod } from "@/types/checkout";

const steps = [
  { id: 1, label: "Delivery Address", icon: MapPin },
  { id: 2, label: "Apply Coupon", icon: Ticket },
  { id: 3, label: "Choose Payment", icon: CreditCard },
];

const emptyNewAddress: AddressPayload = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  country: "",
  state: "",
  city: "",
  zipCode: "",
  addressLine1: "",
  addressLine2: "",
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

const NewAddressForm: React.FC<{
  value: AddressPayload;
  onChange: (field: keyof AddressPayload, value: string) => void;
}> = ({ value, onChange }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 sm:gap-x-6 gap-y-4 sm:gap-y-5 lg:gap-y-3">
      <div>
        <label className={labelClass}>First Name</label>
        <input
          value={value.firstName}
          onChange={(e) => onChange("firstName", e.target.value)}
          placeholder="First Name"
          className={inputClass}
        />
      </div>
      <div>
        <label className={labelClass}>Last Name</label>
        <input
          value={value.lastName}
          onChange={(e) => onChange("lastName", e.target.value)}
          placeholder="Last Name"
          className={inputClass}
        />
      </div>
      <div className="sm:col-span-2">
        <label className={labelClass}>Email</label>
        <input
          type="email"
          value={value.email}
          onChange={(e) => onChange("email", e.target.value)}
          placeholder="Email"
          className={inputClass}
        />
      </div>
      <div className="sm:col-span-2">
        <label className={labelClass}>Phone Number</label>
        <input
          value={value.phone}
          onChange={(e) => onChange("phone", e.target.value)}
          placeholder="Phone Number"
          className={inputClass}
        />
      </div>
      <div>
        <label className={labelClass}>Zip Code / Postal Code</label>
        <input
          value={value.zipCode}
          onChange={(e) => onChange("zipCode", e.target.value)}
          placeholder="Zip Code / Postal Code"
          className={inputClass}
        />
      </div>
      <div>
        <label className={labelClass}>City</label>
        <input
          value={value.city}
          onChange={(e) => onChange("city", e.target.value)}
          placeholder="City"
          className={inputClass}
        />
      </div>
      <div>
        <label className={labelClass}>State</label>
        <input
          value={value.state}
          onChange={(e) => onChange("state", e.target.value)}
          placeholder="State"
          className={inputClass}
        />
      </div>
      <div>
        <label className={labelClass}>Country</label>
        <input
          value={value.country}
          onChange={(e) => onChange("country", e.target.value)}
          placeholder="Country"
          className={inputClass}
        />
      </div>
      <div className="sm:col-span-2">
        <label className={labelClass}>Address 1</label>
        <input
          value={value.addressLine1}
          onChange={(e) => onChange("addressLine1", e.target.value)}
          placeholder="Address 1"
          className={inputClass}
        />
      </div>
      <div className="sm:col-span-2">
        <label className={labelClass}>Address 2</label>
        <input
          value={value.addressLine2 ?? ""}
          onChange={(e) => onChange("addressLine2", e.target.value)}
          placeholder="Address 2"
          className={inputClass}
        />
      </div>
    </div>
  );
};

const AddressCard: React.FC<{
  address: Address;
  selected: boolean;
  onSelect: () => void;
}> = ({ address, selected, onSelect }) => {
  return (
    <label
      className={`flex items-start gap-3 rounded-md border px-4 py-3.5 cursor-pointer transition-colors ${
        selected
          ? "border-neutral-900"
          : "border-neutral-300 hover:border-neutral-400"
      }`}
    >
      <input
        type="radio"
        name="savedAddress"
        checked={selected}
        onChange={onSelect}
        className="accent-neutral-900 shrink-0 mt-1"
      />
      <div className="text-sm text-neutral-800">
        <p className="font-medium">
          {address.firstName} {address.lastName}
          {address.isDefault && (
            <span className="ml-2 text-xs text-emerald-600">(Default)</span>
          )}
        </p>
        <p className="text-neutral-600 mt-0.5">
          {address.addressLine1}
          {address.addressLine2 ? `, ${address.addressLine2}` : ""}
        </p>
        <p className="text-neutral-600">
          {address.city}, {address.state}, {address.country} {address.zipCode}
        </p>
        <p className="text-neutral-500 mt-0.5">{address.phone}</p>
      </div>
    </label>
  );
};

const DeliveryAddressStep: React.FC<{
  addresses: Address[];
  isLoading: boolean;
  selectedId: string | null;
  onSelect: (id: string) => void;
  addingNew: boolean;
  onToggleAddNew: () => void;
  newAddress: AddressPayload;
  onChangeNewAddress: (field: keyof AddressPayload, value: string) => void;
  onSaveNewAddress: () => void;
  isSavingAddress: boolean;
}> = ({
  addresses,
  isLoading,
  selectedId,
  onSelect,
  addingNew,
  onToggleAddNew,
  newAddress,
  onChangeNewAddress,
  onSaveNewAddress,
  isSavingAddress,
}) => {
  return (
    <div>
      <h2 className="font-serif text-xl sm:text-2xl lg:text-xl text-neutral-900">
        Delivery Address
      </h2>

      <div className="mt-4 sm:mt-6 lg:mt-4 space-y-3">
        {isLoading ? (
          <p className="text-sm text-neutral-500">Loading addresses...</p>
        ) : (
          addresses.map((address) => (
            <AddressCard
              key={address.id}
              address={address}
              selected={!addingNew && selectedId === address.id}
              onSelect={() => onSelect(address.id)}
            />
          ))
        )}

        <button
          type="button"
          onClick={onToggleAddNew}
          className={`flex items-center gap-2 rounded-md border px-4 py-3 text-sm font-medium transition-colors w-full ${
            addingNew
              ? "border-neutral-900 text-neutral-900"
              : "border-dashed border-neutral-300 text-neutral-600 hover:border-neutral-400"
          }`}
        >
          <Plus size={15} />
          Add a new address
        </button>

        {addingNew && (
          <div className="pt-2 space-y-4">
            <NewAddressForm value={newAddress} onChange={onChangeNewAddress} />
            <button
              type="button"
              onClick={onSaveNewAddress}
              disabled={isSavingAddress}
              className="rounded-md bg-neutral-900 text-white text-sm font-semibold px-6 py-2.5 hover:bg-neutral-800 transition-colors disabled:opacity-60"
            >
              {isSavingAddress ? "Saving..." : "Save Address"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
const ApplyCouponStep: React.FC<{
  coupon: string;
  onChangeCoupon: (value: string) => void;
  onApply: () => void;
  isApplying: boolean;
  error: string | null;
  appliedCode: string | null;
}> = ({ coupon, onChangeCoupon, onApply, isApplying, error, appliedCode }) => {
  return (
    <div>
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
          disabled={isApplying || !coupon.trim()}
          className="rounded-md bg-neutral-900 text-white text-sm font-semibold px-6 py-2.5 lg:py-2 hover:bg-neutral-800 transition-colors w-full sm:w-auto disabled:opacity-60"
        >
          {isApplying ? "Checking..." : "Apply"}
        </button>
      </div>

      {appliedCode && (
        <p className="mt-3 text-sm text-emerald-600">
          Coupon &quot;{appliedCode}&quot; applied successfully!
        </p>
      )}
      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
    </div>
  );
};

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
            paymentMethod === "COD"
              ? "border-neutral-900"
              : "border-neutral-300 hover:border-neutral-400"
          }`}
        >
          <input
            type="radio"
            name="payment"
            checked={paymentMethod === "COD"}
            onChange={() => onChange("COD")}
            className="accent-neutral-900 shrink-0"
          />
          <span className="text-sm font-medium text-neutral-800">
            Cash on Delivery (COD)
          </span>
        </label>

        <label
          className={`flex items-center gap-3 rounded-md border px-4 py-3.5 lg:py-3 cursor-pointer transition-colors ${
            paymentMethod === "ONLINE"
              ? "border-neutral-900"
              : "border-neutral-300 hover:border-neutral-400"
          }`}
        >
          <input
            type="radio"
            name="payment"
            checked={paymentMethod === "ONLINE"}
            onChange={() => onChange("ONLINE")}
            className="accent-neutral-900 shrink-0"
          />
          <span className="text-sm font-medium text-neutral-800">
            Online Payment (Card / UPI / Netbanking)
          </span>
        </label>
      </div>
    </div>
  );
};

const OrderSummary: React.FC<{
  lineItems: ReturnType<typeof useCartSummary>["lineItems"];
  subtotal: number;
  discount: number;
  total: number;
  paymentMethod: PaymentMethod;
  isPlacingOrder: boolean;
  onPlaceOrder: () => void;
}> = ({
  lineItems,
  subtotal,
  discount,
  total,
  paymentMethod,
  isPlacingOrder,
  onPlaceOrder,
}) => {
  return (
    <div className="rounded-lg border border-neutral-200 bg-white shadow-sm p-4 sm:p-5 lg:p-6">
      <h3 className="font-serif text-lg sm:text-xl text-neutral-900">
        Order Summary
      </h3>

      <div className="mt-5 space-y-4">
        {lineItems.map((item) => (
          <div key={item.id} className="flex gap-3">
            <img
              src={item.image}
              alt={item.title}
              className="w-14 h-14 rounded-md object-cover shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm text-neutral-800 leading-snug break-words">
                {item.title}
              </p>
              <p className="text-xs text-neutral-500 mt-1">Size: {item.note}</p>
              <p className="text-xs text-neutral-500">Qty: {item.qty}</p>
              <p className="text-sm font-medium text-neutral-900 mt-1">
                $ {item.unitPrice.toFixed(2)}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 pt-4 border-t border-neutral-200 space-y-2 text-sm">
        <div className="flex items-center justify-between text-neutral-700 gap-2">
          <span>Subtotal ({lineItems.length} Items):</span>
          <span className="shrink-0">$ {subtotal.toFixed(2)}</span>
        </div>
        {discount > 0 && (
          <div className="flex items-center justify-between text-emerald-600 gap-2">
            <span>Cart Discount:</span>
            <span className="shrink-0">- $ {discount.toFixed(2)}</span>
          </div>
        )}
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
        disabled={isPlacingOrder}
        className="mt-5 w-full rounded-md bg-neutral-900 text-white text-sm font-medium py-3 hover:bg-neutral-800 transition-colors disabled:opacity-60"
      >
        {isPlacingOrder
          ? "Placing order..."
          : `Place Order ${paymentMethod === "COD" ? "with COD" : "Online"}`}
      </button>
    </div>
  );
};

const CheckoutPage: React.FC = () => {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);

  const { lineItems, cartTotal, isLoading: cartLoading } = useCartSummary();
  const { data: addresses = [], isLoading: addressesLoading } = useAddresses();
  const createAddress = useCreateAddress();
  const applyCoupon = useApplyCoupon();
  const checkout = useCheckout();

  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
    null,
  );
  const [addingNewAddress, setAddingNewAddress] = useState(false);
  const [newAddress, setNewAddress] = useState<AddressPayload>(emptyNewAddress);

  const [couponCode, setCouponCode] = useState("");
  const [couponError, setCouponError] = useState<string | null>(null);
  const [couponPreview, setCouponPreview] = useState<{
    code: string;
    subtotal: number;
    discount: number;
    total: number;
  } | null>(null);

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | null>(
    null,
  );

  const showSummary = currentStep === 3 && !!paymentMethod;

  function handleNewAddressChange(field: keyof AddressPayload, value: string) {
    setNewAddress((prev) => ({ ...prev, [field]: value }));
  }

  function handleToggleAddNew() {
    setAddingNewAddress((prev) => !prev);
    setSelectedAddressId(null);
  }

  function handleApplyCoupon() {
    setCouponError(null);
    applyCoupon.mutate(couponCode.trim(), {
      onSuccess: (data) => {
        setCouponPreview({
          code: couponCode.trim(),
          subtotal: data.subtotal,
          discount: data.discount,
          total: data.total,
        });
      },
      onError: (error) => {
        setCouponPreview(null);
        setCouponError(
          error instanceof Error ? error.message : "Invalid coupon.",
        );
      },
    });
  }

  function handleSaveNewAddress() {
    createAddress.mutate(newAddress, {
      onSuccess: (created) => {
        setSelectedAddressId(created.id);
        setAddingNewAddress(false);
        setNewAddress(emptyNewAddress);
      },
    });
  }

  function handleContinue() {
    if (currentStep === 1 && !selectedAddressId) {
      toast.error("Please select or save a delivery address to continue.");
      return;
    }

    setCurrentStep((prev) => Math.min(prev + 1, 3));
  }

  function handlePrevious() {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  }

  async function handlePlaceOrder() {
    if (!paymentMethod) return;

    const selected = addresses.find((a) => a.id === selectedAddressId);
    if (!selected) {
      toast.error("Please select a delivery address.");
      return;
    }

    checkout.mutate(
      {
        paymentMethod,
        shippingFirstName: selected.firstName,
        shippingLastName: selected.lastName,
        shippingEmail: selected.email,
        shippingPhone: selected.phone,
        shippingCountry: selected.country,
        shippingState: selected.state,
        shippingCity: selected.city,
        shippingZipCode: selected.zipCode,
        shippingAddress1: selected.addressLine1,
        shippingAddress2: selected.addressLine2 || undefined,
        couponCode: couponPreview?.code,
      },
      {
        onSuccess: (data) => {
          toast.success("Order placed successfully.");
          router.push(`/order?id=${data.order.id}`);
        },
      },
    );
  }

  const subtotal = couponPreview?.subtotal ?? cartTotal;
  const discount = couponPreview?.discount ?? 0;
  const total = couponPreview?.total ?? cartTotal;

  const isPlacingOrder = checkout.isPending;

  if (cartLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-neutral-500">Loading...</p>
      </div>
    );
  }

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
                <DeliveryAddressStep
                  addresses={addresses}
                  isLoading={addressesLoading}
                  selectedId={selectedAddressId}
                  onSelect={(id) => {
                    setSelectedAddressId(id);
                    setAddingNewAddress(false);
                  }}
                  addingNew={addingNewAddress}
                  onToggleAddNew={handleToggleAddNew}
                  newAddress={newAddress}
                  onChangeNewAddress={handleNewAddressChange}
                  onSaveNewAddress={handleSaveNewAddress}
                  isSavingAddress={createAddress.isPending}
                />
              )}
              {currentStep === 2 && (
                <ApplyCouponStep
                  coupon={couponCode}
                  onChangeCoupon={setCouponCode}
                  onApply={handleApplyCoupon}
                  isApplying={applyCoupon.isPending}
                  error={couponError}
                  appliedCode={couponPreview?.code ?? null}
                />
              )}
              {currentStep === 3 && (
                <ChoosePaymentStep
                  paymentMethod={paymentMethod}
                  onChange={setPaymentMethod}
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
            <div className="lg:sticky lg:top-8">
              <OrderSummary
                lineItems={lineItems}
                subtotal={subtotal}
                discount={discount}
                total={total}
                paymentMethod={paymentMethod}
                isPlacingOrder={isPlacingOrder}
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
