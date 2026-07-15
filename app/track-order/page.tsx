"use client";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function TrackOrderPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      <Card className="w-full max-w-[500px] rounded-lg bg-white shadow-[0_10px_30px_rgba(0,0,0,0.08)]">
        <CardContent className="px-9 py-10">
          <h1 className="mb-10 text-center font-serif text-2xl font-normal tracking-tight text-black">
            Track Your Order
          </h1>

          <div className="space-y-3">
            <label
              htmlFor="order-number"
              className="block text-[14px] font-medium text-[#2b2b2b]"
            >
              Order Number
            </label>

            <div className="relative">
              <Search
                className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400"
                strokeWidth={2}
              />

              <Input
                id="order-number"
                placeholder="Enter your order number"
                className="h-12 rounded-none border-[#d8d8d8] bg-white pl-12 text-[14px] shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
              />
            </div>

            <p className="text-[12px] text-[#6b7280]">
              Enter the order number from your confirmation email
            </p>

            <Button className="mt-5 h-10 w-full rounded-sm bg-[#1d1d1d] text-base font-medium hover:bg-black">
              Track order
            </Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
