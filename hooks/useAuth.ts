"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  login,
  register,
  logout,
  getMe,
  updateProfile,
  updatePassword,
} from "@/lib/api/auth";
import type { LoginPayload, RegisterPayload } from "@/types/user";
import { toast } from "sonner";
import {
  UpdatePasswordInput,
  UpdateProfileInput,
} from "@/lib/validations/profile";

export const authKeys = {
  me: ["auth", "me"] as const,
};

export function useMe() {
  return useQuery({
    queryKey: authKeys.me,
    queryFn: getMe,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
}

export function useLogin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: LoginPayload) => login(payload),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: authKeys.me });
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      toast.success(`Welcome back, ${data.user.firstName}!`);
    },
  });
}

export function useRegister() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: RegisterPayload) => register(payload),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: authKeys.me });
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      toast.success("Account created", {
        duration: 2000,
        onAutoClose: () => {
          toast.info(`Login to get started, ${data.user.firstName}`);
        },
      });
    },
  });
}

export function useLogout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      queryClient.setQueryData(authKeys.me, null);
      queryClient.removeQueries({
        predicate: (query) => query.queryKey[0] !== "auth",
      });
      toast.success("Logged out successfully.");
    },
  });
}
export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateProfileInput) => updateProfile(payload),

    onSuccess: (user) => {
      queryClient.setQueryData(authKeys.me, user);

      toast.success("Profile updated.");
    },
  });
}

export function useUpdatePassword() {
  return useMutation({
    mutationFn: (payload: UpdatePasswordInput) => updatePassword(payload),

    onSuccess: () => {
      toast.success("Password updated.");
    },
  });
}
