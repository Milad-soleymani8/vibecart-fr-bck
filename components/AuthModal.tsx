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

export default function AuthModal() {
  const { isOpen, setOpen, activeTab, setActiveTab } = useAuthModal();

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");

  const handleLogin = () => {
    // handle login submit here
  };

  const handleSignup = () => {
    // handle signup submit here
  };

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

              <button
                type="button"
                onClick={handleLogin}
                className="mt-6 w-full rounded-md bg-neutral-900 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
              >
                login
              </button>
            </TabsContent>

            {/* ---------------- Sign up tab ---------------- */}
            <TabsContent value="signup" className="mt-6">
              <h3 className="text-lg font-bold text-foreground">Sign-up</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                create a new account to get started!
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">
                    Name
                  </label>
                  <input
                    type="text"
                    value={signupName}
                    onChange={(e) => setSignupName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full rounded-md border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/20"
                  />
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

              <button
                type="button"
                onClick={handleSignup}
                className="mt-6 w-full rounded-md bg-neutral-900 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
              >
                login
              </button>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}
