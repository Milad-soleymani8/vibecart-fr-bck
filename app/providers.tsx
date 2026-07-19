"use client";

import { useState } from "react";
import {
  QueryClient,
  QueryClientProvider,
  MutationCache,
} from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { Toaster, toast } from "sonner";
import { CartProvider } from "@/contexts/cart-context";
import { MenuProvider } from "@/contexts/menu-context";
import { SearchProvider } from "@/contexts/search-context";
import { AuthModalProvider } from "@/contexts/auth-modal-context";
import { ApiError } from "@/lib/api/client";

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
            refetchOnWindowFocus: false,
          },
        },
        mutationCache: new MutationCache({
          onError: (error) => {
            const message =
              error instanceof ApiError
                ? error.message
                : "Something went wrong.";
            toast.error(message);
          },
        }),
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>
        <MenuProvider>
          <SearchProvider>
            <AuthModalProvider>
              {children}
              <Toaster position="top-center" richColors closeButton />
            </AuthModalProvider>
          </SearchProvider>
        </MenuProvider>
      </CartProvider>
      {process.env.NODE_ENV === "development" && (
        <ReactQueryDevtools initialIsOpen={false} />
      )}
    </QueryClientProvider>
  );
}
