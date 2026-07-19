"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useAuthModal } from "@/contexts/auth-modal-context";
import { useLogin, useRegister } from "@/hooks/useAuth";
import { ApiError } from "@/lib/api/client";

export default function AuthModal() {
  const { isOpen, setOpen, activeTab, setActiveTab } = useAuthModal();

  const login = useLogin();
  const register = useRegister();

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const [signupFirstName, setSignupFirstName] = useState("");
  const [signupLastName, setSignupLastName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");

  function resetForms() {
    setLoginEmail("");
    setLoginPassword("");
    setSignupFirstName("");
    setSignupLastName("");
    setSignupEmail("");
    setSignupPassword("");
  }

  function handleLogin() {
    login.mutate(
      { email: loginEmail, password: loginPassword },
      {
        onSuccess: () => {
          resetForms();
          setOpen(false);
        },
      },
    );
  }

  function handleSignup() {
    register.mutate(
      {
        firstName: signupFirstName,
        lastName: signupLastName,
        email: signupEmail,
        password: signupPassword,
      },
      {
        onSuccess: () => {
          resetForms();
          setOpen(false);
        },
      },
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={setOpen}>
      <DialogContent className="w-[90vw] max-w-md gap-0 rounded-lg p-0 sm:max-w-lg">
        <DialogHeader className="px-5 mb-4 pt-6 sm:px-8">
          <DialogTitle className="font-serif text-center text-2xl font-bold text-foreground sm:text-3xl">
            Login/Sign-up
          </DialogTitle>
        </DialogHeader>

        <div className="px-5 pb-6 pt-5 sm:px-8 sm:pb-8">
          <Tabs
            value={activeTab}
            onValueChange={(value) => setActiveTab(value as "login" | "signup")}
          >
            <TabsList className="grid w-full grid-cols-2 rounded-full bg-muted p-1">
              <TabsTrigger value="login" className="rounded-full text-sm">
                login
              </TabsTrigger>
              <TabsTrigger value="signup" className="rounded-full text-sm">
                sign-up
              </TabsTrigger>
            </TabsList>

            <TabsContent value="login" className="mt-6">
              <h3 className="text-lg font-bold text-foreground">login</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Enter your credentials to access your account
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">
                    Email
                  </label>
                  <input
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="enter your email"
                    className="w-full rounded-md border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/20"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">
                    password
                  </label>
                  <input
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="enter password"
                    className="w-full rounded-md border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/20"
                  />
                </div>
              </div>

              {login.isError && (
                <p className="mt-3 text-sm text-red-500">
                  {login.error instanceof ApiError
                    ? login.error.message
                    : "something went wrong!"}
                </p>
              )}

              <button
                type="button"
                onClick={handleLogin}
                disabled={login.isPending}
                className="mt-6 w-full rounded-md bg-neutral-900 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-800 disabled:opacity-60"
              >
                {login.isPending ? "..." : "login"}
              </button>
            </TabsContent>

            <TabsContent value="signup" className="mt-6">
              <h3 className="text-lg font-bold text-foreground">Sign-up</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                create a new account to get started!
              </p>

              <div className="mt-5 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-foreground">
                      First name
                    </label>
                    <input
                      type="text"
                      value={signupFirstName}
                      onChange={(e) => setSignupFirstName(e.target.value)}
                      placeholder="John"
                      className="w-full rounded-md border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/20"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-foreground">
                      Last name
                    </label>
                    <input
                      type="text"
                      value={signupLastName}
                      onChange={(e) => setSignupLastName(e.target.value)}
                      placeholder="Doe"
                      className="w-full rounded-md border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">
                    Email
                  </label>
                  <input
                    type="email"
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                    placeholder="enter your email"
                    className="w-full rounded-md border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/20"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">
                    password
                  </label>
                  <input
                    type="password"
                    value={signupPassword}
                    onChange={(e) => setSignupPassword(e.target.value)}
                    placeholder="enter password"
                    className="w-full rounded-md border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/20"
                  />
                </div>
              </div>

              {register.isError && (
                <p className="mt-3 text-sm text-red-500">
                  {register.error instanceof ApiError
                    ? register.error.message
                    : "unknown error!"}
                </p>
              )}

              <button
                type="button"
                onClick={handleSignup}
                disabled={register.isPending}
                className="mt-6 w-full rounded-md bg-neutral-900 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-800 disabled:opacity-60"
              >
                {register.isPending ? "..." : "sign-up"}
              </button>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}
