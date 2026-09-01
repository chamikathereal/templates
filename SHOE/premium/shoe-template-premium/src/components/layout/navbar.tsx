"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles, Search, ShoppingBag, Menu, X, Heart } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn, withBasePath, pageRoute } from "@/lib/utils";
import {
  useSiteData,
  contentObject,
  contentText,
} from "@/lib/siteDataContext";

const PAGE_KEYS = [
  { id: "home", defaultLabel: "Home", href: "/" },
  { id: "products", defaultLabel: "Products", href: "/products" },
  { id: "about_us", defaultLabel: "About", href: "/about" },
  { id: "testimonials", defaultLabel: "Testimonials", href: "/testimonials" },
  { id: "contact", defaultLabel: "Contact", href: "/contact" },
];

function NavLabel({ pageKey, value }: { pageKey: string; value: string }) {
  if (pageKey === "home") {
    return <span data-preview-field-path="common.navLabels.home">{value}</span>;
  }
  if (pageKey === "products") {
    return <span data-preview-field-path="common.navLabels.products">{value}</span>;
  }
  if (pageKey === "about_us") {
    return <span data-preview-field-path="common.navLabels.about_us">{value}</span>;
  }
  if (pageKey === "testimonials") {
    return <span data-preview-field-path="common.navLabels.testimonials">{value}</span>;
  }
  return <span data-preview-field-path="common.navLabels.contact">{value}</span>;
}

export function Navbar() {
  const pathname = usePathname();
  const siteData = useSiteData();
  const common = contentObject(contentObject(siteData.content).common);
  const navLabels = contentObject(common.navLabels);
  const requiredPages =
    siteData.requirements?.requiredPages ??
    siteData.template?.structure?.pages ??
    ["home", "products", "about_us", "testimonials", "contact"];

  const [isScrolled, setIsScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const websiteTitle = contentText(common.websiteTitle) || "SoleCharm";
  const logoUrl = contentText(common.logoUrl);

  const availableNavLinks = PAGE_KEYS.filter((p) => requiredPages.includes(p.id));

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-300",
        isScrolled
          ? "bg-background/90 backdrop-blur-md border-b border-border/70 shadow-2xs py-3"
          : "bg-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Brand */}
          <button
            type="button"
            data-target-page="home"
            onClick={() => {
              window.location.href = withBasePath(pageRoute("home"));
            }}
            className="flex items-center gap-2.5 group shrink-0 text-left bg-transparent border-0 p-0 cursor-pointer"
          >
            {logoUrl ? (
              <img
                src={withBasePath(logoUrl)}
                alt={websiteTitle}
                data-preview-field-path="common.logoUrl"
                className="w-9 h-9 rounded-2xl object-cover shadow-2xs ring-1 ring-border/50 group-hover:scale-105 transition-transform"
              />
            ) : (
              <span
                data-preview-field-path="common.logoUrl"
                className="w-9 h-9 rounded-2xl bg-gradient-to-br from-primary to-amber-500 flex items-center justify-center text-white shadow-xs group-hover:rotate-6 transition-transform"
              >
                <Sparkles className="w-5 h-5" />
              </span>
            )}
            <div className="flex flex-col">
              <span
                data-preview-field-path="common.websiteTitle"
                className="font-heading text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors"
              >
                {websiteTitle}
              </span>
              <span
                data-preview-field-path="common.tagline"
                className="text-[10px] tracking-widest uppercase font-medium text-muted-foreground -mt-1"
              >
                {contentText(common.tagline) || "Footwear & Co."}
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="desktop-nav items-center gap-1.5 bg-card/60 backdrop-blur-xs px-3 py-1.5 rounded-full border border-border/60 shadow-2xs">
            {PAGE_KEYS.map((link) => {
              const isEnabled = requiredPages.includes(link.id);
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(link.href);
              const label =
                contentText(navLabels[link.id]) || link.defaultLabel;

              return isEnabled ? (
                <button
                  type="button"
                  key={link.id}
                  data-target-page={link.id}
                  onClick={() => {
                    window.location.href = withBasePath(pageRoute(link.id));
                  }}
                  className={cn(
                    "px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer border-0 bg-transparent",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-2xs"
                      : "text-foreground/75 hover:text-foreground hover:bg-muted/60"
                  )}
                >
                  <NavLabel pageKey={link.id} value={label} />
                </button>
              ) : (
                <span
                  key={link.id}
                  data-target-page={link.id}
                  className="px-4 py-1.5 rounded-full text-sm font-medium text-foreground/40"
                >
                  <NavLabel pageKey={link.id} value={label} />
                </span>
              );
            })}
          </nav>

          {/* Actions & Utilities */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Search visual button */}
            {requiredPages.includes("products") && (
              <button
                type="button"
                data-target-page="products"
                onClick={() => {
                  window.location.href = withBasePath(pageRoute("products"));
                }}
                data-preview-static="Navbar product catalog search action"
                className="inline-flex items-center justify-center rounded-full w-9 h-9 text-foreground/70 hover:text-foreground hover:bg-muted/60 transition-colors bg-transparent border-0 cursor-pointer p-0"
                aria-label="Search shoes"
              >
                <Search className="w-4 h-4" />
              </button>
            )}

            {/* Cart visual button */}
            {requiredPages.includes("products") && (
              <button
                type="button"
                data-target-page="products"
                onClick={() => {
                  window.location.href = withBasePath(pageRoute("products"));
                }}
                data-preview-static="Navbar product cart action"
                className="relative inline-flex items-center justify-center rounded-full w-9 h-9 text-foreground/70 hover:text-foreground hover:bg-muted/60 transition-colors bg-transparent border-0 cursor-pointer p-0"
                aria-label="Cart"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-primary ring-2 ring-background" />
              </button>
            )}

            <ThemeToggle />

            {/* Mobile hamburger menu */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger
                render={
                  <button
                    type="button"
                    data-preview-static="Mobile hamburger menu navigation trigger"
                    className="mobile-only items-center justify-center rounded-full w-9 h-9 text-foreground/80 hover:bg-muted/60 transition-colors"
                    aria-label="Open mobile menu"
                  >
                    <Menu className="w-5 h-5" />
                  </button>
                }
              />
              <SheetContent
                side="right"
                className="w-[300px] sm:w-[350px] bg-card/95 backdrop-blur-md p-6 flex flex-col justify-between border-l border-border/70"
              >
                <div>
                  <SheetHeader className="mb-6 text-left">
                    <SheetTitle className="flex items-center gap-2 font-heading text-xl">
                      <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-amber-500 flex items-center justify-center text-white">
                        <Sparkles className="w-4 h-4" />
                      </span>
                      <span data-preview-static="Mobile drawer brand title">{websiteTitle}</span>
                    </SheetTitle>
                  </SheetHeader>

                  <div className="flex flex-col gap-2">
                    {availableNavLinks.map((link) => {
                      const isActive =
                        link.href === "/"
                          ? pathname === "/"
                          : pathname?.startsWith(link.href);
                      const label =
                        contentText(navLabels[link.id]) || link.defaultLabel;

                      return (
                        <button
                          type="button"
                          key={link.id}
                          data-target-page={link.id}
                          onClick={() => {
                            setMobileOpen(false);
                            window.location.href = withBasePath(pageRoute(link.id));
                          }}
                          className={cn(
                            "px-4 py-3 rounded-2xl text-base font-medium transition-all flex items-center justify-between bg-transparent border-0 cursor-pointer text-left w-full",
                            isActive
                              ? "bg-primary text-primary-foreground font-semibold shadow-xs"
                              : "text-foreground/80 hover:bg-muted/70"
                          )}
                        >
                          <span data-preview-static="Mobile navigation link item label">{label}</span>
                          {isActive && (
                            <Sparkles className="w-4 h-4 opacity-80" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-6 border-t border-border/60 flex flex-col gap-3">
                  <p
                    data-preview-static="Mobile drawer brand short description"
                    className="text-xs text-muted-foreground"
                  >
                    {contentText(common.shortDescription)}
                  </p>
                  {requiredPages.includes("products") && (
                    <button
                      type="button"
                      data-target-page="products"
                      onClick={() => {
                        setMobileOpen(false);
                        window.location.href = withBasePath(pageRoute("products"));
                      }}
                      data-preview-static="Mobile drawer catalog action button"
                      className="w-full rounded-2xl font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-11 border-0 cursor-pointer flex items-center justify-center text-sm"
                    >
                      Shop Full Catalog
                    </button>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
