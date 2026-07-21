"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  User as UserIcon,
  Package,
  Undo2,
  Lock,
  LogOut,
  Camera,
  Eye,
  EyeOff,
  ChevronRight,
  MapPin,
} from "lucide-react";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  useLogout,
  useMe,
  useUpdatePassword,
  useUpdateProfile,
} from "@/hooks/useAuth";
import type { User } from "@/types/user";
import {
  useAddresses,
  useCreateAddress,
  useUpdateAddress,
} from "@/hooks/useAddresses";

/* ---------------------------------- Types ---------------------------------- */

type OrderStatus = "Delivered" | "Shipped" | "Processing" | "Cancelled";
type RefundStatus = "Refunded" | "Processing";

interface Order {
  id: string;
  date: string;
  itemsCount: number;
  total: number;
  status: OrderStatus;
}

interface Refund {
  id: string;
  date: string;
  amount: number;
  status: RefundStatus;
  reason: string;
}

/* --------------------------------- Mock Data -------------------------------- */

const orders: Order[] = [
  {
    id: "VC-451678",
    date: "Nov 26, 2026",
    itemsCount: 2,
    total: 404.0,
    status: "Delivered",
  },
  {
    id: "VC-448213",
    date: "Oct 14, 2026",
    itemsCount: 1,
    total: 210.0,
    status: "Shipped",
  },
  {
    id: "VC-445590",
    date: "Sep 20, 2026",
    itemsCount: 3,
    total: 612.5,
    status: "Processing",
  },
  {
    id: "VC-439087",
    date: "Sep 2, 2026",
    itemsCount: 1,
    total: 128.0,
    status: "Cancelled",
  },
];

const refunds: Refund[] = [
  {
    id: "VC-439087",
    date: "Sep 10, 2026",
    amount: 128.0,
    status: "Refunded",
    reason: "Order cancelled before shipping",
  },
  {
    id: "VC-421056",
    date: "Aug 1, 2026",
    amount: 75.0,
    status: "Processing",
    reason: "Item damaged on arrival",
  },
];

const labelClass = "text-sm font-medium text-foreground mb-1.5 block";

/* ------------------------------ Status Badges ------------------------------ */

function OrderStatusBadge({ status }: { status: OrderStatus }) {
  const styles: Record<OrderStatus, string> = {
    Delivered: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Shipped: "bg-blue-50 text-blue-700 border-blue-200",
    Processing: "bg-amber-50 text-amber-700 border-amber-200",
    Cancelled: "bg-red-50 text-red-700 border-red-200",
  };
  return (
    <Badge variant="outline" className={`${styles[status]} font-medium`}>
      {status}
    </Badge>
  );
}

function RefundStatusBadge({ status }: { status: RefundStatus }) {
  const styles: Record<RefundStatus, string> = {
    Refunded: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Processing: "bg-amber-50 text-amber-700 border-amber-200",
  };
  return (
    <Badge variant="outline" className={`${styles[status]} font-medium`}>
      {status}
    </Badge>
  );
}

/* ------------------------------ Profile Header ------------------------------ */

function ProfileHeaderCard({ user }: { user: User | null }) {
  const initials = user
    ? `${user.firstName[0] ?? ""}${user.lastName[0] ?? ""}`.toUpperCase()
    : "";

  return (
    <Card>
      <CardContent className="flex flex-col items-center gap-3 py-6 sm:py-8 text-center">
        <div className="relative">
          <Avatar className="h-20 w-20 sm:h-24 sm:w-24 border border-border">
            <AvatarImage
              src={user?.avatar ?? undefined}
              alt={user?.firstName}
            />
            <AvatarFallback className="text-lg font-semibold">
              {initials}
            </AvatarFallback>
          </Avatar>
          <button
            type="button"
            aria-label="Change avatar"
            className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-foreground text-background shadow-sm hover:opacity-90 transition-opacity"
          >
            <Camera size={13} />
          </button>
        </div>

        <div>
          <p className="font-serif text-lg sm:text-xl font-semibold text-foreground">
            {user ? `${user.firstName} ${user.lastName}` : "..."}
          </p>
          <p className="text-sm text-muted-foreground mt-0.5 break-all">
            {user?.email ?? ""}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
/* --------------------------------- Side Nav --------------------------------- */

const NAV_ITEMS = [
  { value: "profile", label: "My Profile", icon: UserIcon },
  { value: "orders", label: "My Orders", icon: Package },
  { value: "refunds", label: "Refunded Orders", icon: Undo2 },
  { value: "security", label: "Change Password", icon: Lock },
];

function ProfileNav({ activeTab }: { activeTab: string }) {
  return (
    <TabsList className="contents">
      {NAV_ITEMS.map(({ value, label, icon: Icon }) => {
        const isActive = value === activeTab;
        return (
          <TabsTrigger
            key={value}
            value={value}
            className={`inline-flex shrink-0 snap-start items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium shadow-none transition-colors hover:text-foreground lg:w-full lg:justify-start lg:gap-2.5 lg:rounded-md lg:px-3.5 lg:py-2.5 ${
              isActive
                ? "border-foreground! bg-foreground! text-background! "
                : "border-border! bg-background! text-muted-foreground! lg:border-transparent! lg:bg-transparent!"
            }`}
          >
            <Icon size={15} strokeWidth={1.75} className="shrink-0" />
            {label}
          </TabsTrigger>
        );
      })}
    </TabsList>
  );
}

/* ------------------------------- Logout Button ------------------------------ */

function LogoutButton() {
  const router = useRouter();
  const logout = useLogout();

  function handleLogout() {
    logout.mutate(undefined, {
      onSuccess: () => router.push("/"),
    });
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger className="inline-flex w-auto shrink-0 snap-start items-center gap-2 whitespace-nowrap rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-100 lg:w-full lg:justify-start lg:gap-2.5 lg:rounded-md lg:border-transparent lg:bg-transparent lg:px-3.5 lg:py-2.5 lg:hover:bg-red-50">
        <LogOut size={15} strokeWidth={1.75} />
        Log Out
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Log out of your account?</AlertDialogTitle>
          <AlertDialogDescription>
            You&apos;ll need to sign in again to view your orders and profile
            details.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleLogout}
            disabled={logout.isPending}
            className="bg-red-600 text-white hover:bg-red-700"
          >
            {logout.isPending ? "..." : "Log Out"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

/* ------------------------------- Profile Info Tab ---------------------------- */

function ProfileInfoTab({ user }: { user: User | null }) {
  const { data: addresses } = useAddresses();
  const defaultAddress = addresses?.[0] ?? null;

  const [form, setForm] = useState({
    firstName: user?.firstName ?? "",
    lastName: user?.lastName ?? "",
    email: user?.email ?? "",
    phone: user?.phone ?? "",
    address1: "",
    address2: "",
    city: "",
    state: "",
    zip: "",
    country: "",
  });

  const [addressLoaded, setAddressLoaded] = useState(false);

  useEffect(() => {
    if (defaultAddress && !addressLoaded) {
      setForm((prev) => ({
        ...prev,
        address1: defaultAddress.addressLine1,
        address2: defaultAddress.addressLine2 ?? "",
        city: defaultAddress.city,
        state: defaultAddress.state,
        zip: defaultAddress.zipCode,
        country: defaultAddress.country,
      }));
      setAddressLoaded(true);
    }
  }, [defaultAddress, addressLoaded]);

  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateProfile = useUpdateProfile();
  const createAddress = useCreateAddress();
  const updateAddress = useUpdateAddress();

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (saved) setSaved(false);
  };

  const hasAddressInput = Boolean(
    form.address1.trim() ||
    form.city.trim() ||
    form.state.trim() ||
    form.zip.trim(),
  );

  async function handleSave() {
    setSaving(true);
    setError(null);

    try {
      const tasks: Promise<unknown>[] = [
        updateProfile.mutateAsync({
          firstName: form.firstName,
          lastName: form.lastName,
          email: form.email,
          phone: form.phone,
        }),
      ];

      if (hasAddressInput) {
        const addressPayload = {
          firstName: form.firstName,
          lastName: form.lastName,
          email: form.email,
          phone: form.phone,
          country: form.country,
          state: form.state,
          city: form.city,
          zipCode: form.zip,
          addressLine1: form.address1,
          addressLine2: form.address2 || undefined,
          isDefault: true,
        };

        tasks.push(
          defaultAddress
            ? updateAddress.mutateAsync({
                id: defaultAddress.id,
                payload: addressPayload,
              })
            : createAddress.mutateAsync(addressPayload),
        );
      }

      await Promise.all(tasks);

      setSaved(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-serif text-xl font-semibold">
          Profile Info
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="firstName" className={labelClass}>
              First Name
            </Label>
            <Input
              id="firstName"
              value={form.firstName}
              onChange={(e) => handleChange("firstName", e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="lastName" className={labelClass}>
              Last Name
            </Label>
            <Input
              id="lastName"
              value={form.lastName}
              onChange={(e) => handleChange("lastName", e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="email" className={labelClass}>
              Email
            </Label>
            <Input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="phone" className={labelClass}>
              Phone Number
            </Label>
            <Input
              id="phone"
              value={form.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
            />
          </div>
        </div>

        <Separator className="my-6" />

        <div className="mb-4 flex items-center gap-2 text-foreground">
          <MapPin size={16} strokeWidth={1.75} />
          <h3 className="text-sm font-semibold">Default Address</h3>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Label htmlFor="address1" className={labelClass}>
              Address 1
            </Label>
            <Input
              id="address1"
              value={form.address1}
              onChange={(e) => handleChange("address1", e.target.value)}
            />
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="address2" className={labelClass}>
              Address 2
            </Label>
            <Input
              id="address2"
              value={form.address2}
              onChange={(e) => handleChange("address2", e.target.value)}
              placeholder="Optional"
            />
          </div>
          <div>
            <Label htmlFor="city" className={labelClass}>
              City
            </Label>
            <Input
              id="city"
              value={form.city}
              onChange={(e) => handleChange("city", e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="state" className={labelClass}>
              State
            </Label>
            <Input
              id="state"
              value={form.state}
              onChange={(e) => handleChange("state", e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="zip" className={labelClass}>
              Zip Code
            </Label>
            <Input
              id="zip"
              value={form.zip}
              onChange={(e) => handleChange("zip", e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="country" className={labelClass}>
              Country
            </Label>
            <Input
              id="country"
              value={form.country}
              onChange={(e) => handleChange("country", e.target.value)}
            />
          </div>
        </div>

        <div className="mt-6 flex flex-col-reverse items-center gap-3 sm:flex-row sm:justify-end">
          {error && <p className="text-sm text-red-600">{error}</p>}
          {saved && <p className="text-sm text-emerald-600">Changes saved.</p>}
          <Button
            onClick={handleSave}
            disabled={saving}
            className="w-full bg-coral text-coral-foreground hover:opacity-90 sm:w-auto"
          >
            {saving ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

/* --------------------------------- Orders Tab -------------------------------- */

function OrdersTab() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-serif text-xl font-semibold">
          My Orders
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {orders.map((order) => (
          <div
            key={order.id}
            className="flex flex-col gap-3 rounded-lg border border-border p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-3 sm:items-center">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted">
                <Package size={17} strokeWidth={1.75} />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {order.id}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {order.date} &bull; {order.itemsCount}{" "}
                  {order.itemsCount === 1 ? "item" : "items"}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 sm:justify-end">
              <OrderStatusBadge status={order.status} />
              <span className="text-sm font-semibold text-foreground w-16 text-right shrink-0">
                ${order.total.toFixed(2)}
              </span>
              <button
                type="button"
                aria-label="View order details"
                className="text-muted-foreground hover:text-foreground transition-colors shrink-0"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

/* -------------------------------- Refunds Tab -------------------------------- */

function RefundsTab() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-serif text-xl font-semibold">
          Refunded Orders
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {refunds.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            You have no refund requests.
          </p>
        ) : (
          refunds.map((refund) => (
            <div
              key={refund.id}
              className="flex flex-col gap-3 rounded-lg border border-border p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-3 sm:items-center">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted">
                  <Undo2 size={17} strokeWidth={1.75} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {refund.id}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {refund.date} &bull; {refund.reason}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <RefundStatusBadge status={refund.status} />
                <span className="text-sm font-semibold text-foreground w-16 text-right shrink-0">
                  ${refund.amount.toFixed(2)}
                </span>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}

/* ------------------------------ Password Field ------------------------------- */

function PasswordField({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <Label htmlFor={id} className={labelClass}>
        {label}
      </Label>
      <div className="relative">
        <Input
          id={id}
          type={visible ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="pr-10"
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
        >
          {visible ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
    </div>
  );
}

/* -------------------------------- Security Tab ------------------------------- */

function SecurityTab() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const updatePasswordMutation = useUpdatePassword();
  const handleUpdatePassword = async () => {
    setError(null);
    setSuccess(false);

    try {
      await updatePasswordMutation.mutateAsync({
        currentPassword,
        newPassword,
        confirmPassword,
      });

      setSuccess(true);

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error: any) {
      setError(error.message);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-serif text-xl font-semibold">
          Change Password
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-4 max-w-md">
          <PasswordField
            id="currentPassword"
            label="Current Password"
            value={currentPassword}
            onChange={setCurrentPassword}
          />
          <PasswordField
            id="newPassword"
            label="New Password"
            value={newPassword}
            onChange={setNewPassword}
          />
          <PasswordField
            id="confirmPassword"
            label="Confirm New Password"
            value={confirmPassword}
            onChange={setConfirmPassword}
          />
          <p className="text-xs text-muted-foreground -mt-1">
            Use at least 8 characters, including a number and a symbol.
          </p>

          {error && <p className="text-sm text-red-600">{error}</p>}
          {success && (
            <p className="text-sm text-emerald-600">
              Your password has been updated.
            </p>
          )}

          <Button
            onClick={handleUpdatePassword}
            className="w-full bg-coral text-coral-foreground hover:opacity-90 sm:w-auto"
          >
            Update Password
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

/* --------------------------------- Page --------------------------------- */

export default function MyProfilePage() {
  const [activeTab, setActiveTab] = useState("profile");
  const { data: user, isLoading } = useMe();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-muted-foreground">Loading...</p>
      </div>
    );
  }
  return (
    <div className="w-full min-h-screen bg-muted/30 px-4 py-6 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-5xl">
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-6 sm:mb-8">
          My Profile
        </h1>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr] lg:gap-8">
            <div className="space-y-4 lg:sticky lg:top-8 lg:self-start">
              <ProfileHeaderCard user={user ?? null} />
              <Card className="p-2">
                <div className="relative">
                  <div className="flex flex-row items-center gap-2 overflow-x-auto scroll-smooth snap-x snap-proximity px-1 py-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-col lg:items-stretch lg:gap-1 lg:overflow-visible lg:snap-none lg:px-0 lg:py-0">
                    <ProfileNav activeTab={activeTab} />
                    <Separator className="hidden lg:block my-1" />
                    <LogoutButton />
                  </div>
                </div>
              </Card>
            </div>

            <div className="min-w-0">
              <TabsContent value="profile" className="mt-0">
                <ProfileInfoTab user={user ?? null} />
              </TabsContent>
              <TabsContent value="orders" className="mt-0">
                <OrdersTab />
              </TabsContent>
              <TabsContent value="refunds" className="mt-0">
                <RefundsTab />
              </TabsContent>
              <TabsContent value="security" className="mt-0">
                <SecurityTab />
              </TabsContent>
            </div>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
