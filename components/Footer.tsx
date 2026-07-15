"use client";

import { FaFacebookF, FaInstagram, FaYoutube, FaTwitter } from "react-icons/fa";
import { AtSign } from "lucide-react";

const columns = [
  {
    title: "COMPANY",
    links: ["About Us", "Careers", "Affiliates", "Blog", "Contact Us"],
  },
  {
    title: "SHOP",
    links: ["New Arrivals", "Accessories", "Men", "Women", "All Products"],
  },
  {
    title: "HELP",
    links: [
      "Customer Service",
      "My Account",
      "Find a Store",
      "Legal & Privacy",
      "Gift Card",
    ],
  },
];

const socials = [
  { icon: FaFacebookF, label: "Facebook" },
  { icon: FaInstagram, label: "Instagram" },
  { icon: FaYoutube, label: "YouTube" },
  { icon: AtSign, label: "Email" },
  { icon: FaTwitter, label: "Twitter" },
];

export default function Footer() {
  return (
    <footer className="bg-footer text-footer-foreground">
      <div className="mx-auto max-w-[1400px] px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand column */}
          <div className="lg:pr-6">
            <h2 className="font-serif text-2xl font-bold tracking-wide">
              VIBECART
            </h2>
            <address className="mt-5 text-sm not-italic leading-relaxed text-footer-muted">
              8569 Bond Rd, Elk Grove, California,
              <br />
              95624, United States.
            </address>
            <div className="mt-4 space-y-2 text-sm text-footer-muted">
              <a
                href="mailto:contact@vibecart.com"
                className="block transition-colors hover:text-footer-foreground"
              >
                contact@vibecart.com
              </a>
              <a
                href="tel:+19166855555"
                className="block transition-colors hover:text-footer-foreground"
              >
                +(916) 685-5555
              </a>
            </div>
            <div className="mt-6 flex items-center gap-5">
              {socials.map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="text-footer-foreground transition-opacity hover:opacity-70"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-base font-bold tracking-wide">{col.title}</h3>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-footer-muted transition-colors hover:text-footer-foreground"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Subscribe column */}
          <div>
            <h3 className="text-base font-bold tracking-wide">SUBSCRIBE</h3>
            <p className="mt-5 text-sm leading-relaxed text-footer-muted">
              Be the first to get the latest news about friends, promotions, new
              arrivals, discounts and more!
            </p>
            <form
              className="mt-5 flex max-w-xs items-stretch"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                required
                placeholder="Email Address"
                aria-label="Email Address"
                className="w-full border border-footer-border bg-transparent px-3 py-2 text-sm text-footer-foreground placeholder:text-footer-muted focus:outline-none focus:ring-1 focus:ring-footer-foreground/40"
              />
              <button
                type="submit"
                className="cursor-pointer border border-l-0 border-footer-border px-4 text-sm font-semibold text-footer-foreground transition-colors hover:bg-footer-foreground hover:text-footer"
              >
                JOIN
              </button>
            </form>
            <p className="mt-6 text-sm font-bold">Secure Payments</p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-footer-border">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-4 px-6 py-5 text-sm sm:flex-row">
          <p className="text-footer-muted">&copy; 2026 VIBECART</p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <span className="flex items-center gap-2">
              <span className="text-footer-muted">Language</span>
              <span className="font-semibold">United States | English</span>
            </span>
            <span className="flex items-center gap-2">
              <span className="text-footer-muted">Currency</span>
              <span className="font-semibold">USD</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
