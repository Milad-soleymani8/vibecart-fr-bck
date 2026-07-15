"use client";
import React, { createContext, useContext, useState, useCallback } from "react";

export type AuthTab = "login" | "signup";

interface AuthModalContextValue {
  isOpen: boolean;
  activeTab: AuthTab;
  setActiveTab: (tab: AuthTab) => void;
  openAuthModal: (tab?: AuthTab) => void;
  closeAuthModal: () => void;
  setOpen: (open: boolean) => void;
}

const AuthModalContext = createContext<AuthModalContextValue | undefined>(
  undefined,
);

export function AuthModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<AuthTab>("login");

  const openAuthModal = useCallback((tab: AuthTab = "login") => {
    setActiveTab(tab);
    setIsOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => setIsOpen(false), []);
  const setOpen = useCallback((open: boolean) => setIsOpen(open), []);

  return (
    <AuthModalContext.Provider
      value={{
        isOpen,
        activeTab,
        setActiveTab,
        openAuthModal,
        closeAuthModal,
        setOpen,
      }}
    >
      {children}
    </AuthModalContext.Provider>
  );
}

export function useAuthModal() {
  const ctx = useContext(AuthModalContext);
  if (!ctx) {
    throw new Error("useAuthModal must be used within an AuthModalProvider");
  }
  return ctx;
}
