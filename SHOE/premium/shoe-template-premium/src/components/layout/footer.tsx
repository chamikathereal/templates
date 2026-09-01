"use client";

import * as React from "react";
import Link from "next/link";
import { Sparkles, ArrowRight, Truck, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import {
  useSiteData,
  contentObject,
  contentText,
} from "@/lib/siteDataContext";
import { withBasePath, pageRoute } from "@/lib/utils";

export function Footer() {
  const [email, setEmail] = React.useState("");
  const siteData = useSiteData();
  const common = contentObject(contentObject(siteData.content).common);
  const navLabels = contentObject(common.navLabels);
  const requiredPages =
    siteData.requirements?.requiredPages ??
    siteData.template?.structure?.pages ??
    ["home", "products", "about_us", "testimonials", "contact"];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    toast.success("Welcome to the SoleCharm family! Check your inbox for 15% off.");
    setEmail("");
  };

  const websiteTitle = contentText(common.websiteTitle) || "SoleCharm";
  const logoUrl = contentText(common.logoUrl);
  const whatsappNumber = contentText(common.whatsappNumber) || "15559876543";

  return (
    <footer className="mt-20 border-t border-border/70 bg-card/40 backdrop-blur-xs pt-16 pb-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-border/50">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <button
              type="button"
              data-target-page="home"
              onClick={() => {
                window.location.href = withBasePath(pageRoute("home"));
              }}
              className="flex items-center gap-2 group w-fit text-left bg-transparent border-0 p-0 cursor-pointer"
            >
              {logoUrl ? (
                <img
                  src={withBasePath(logoUrl)}
                  alt={websiteTitle}
                  data-preview-field-path="common.logoUrl"
                  className="w-8 h-8 rounded-xl object-cover shadow-2xs"
                />
              ) : (
                <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-amber-500 flex items-center justify-center text-white shadow-2xs">
                  <Sparkles className="w-4 h-4" />
                </span>
              )}
              <span
                data-preview-field-path="common.footerHeading"
                className="font-heading text-xl font-bold tracking-tight text-foreground"
              >
                {contentText(common.footerHeading) || websiteTitle}
              </span>
            </button>
            <p
              data-preview-field-path="common.shortDescription"
              className="text-xs text-muted-foreground/80 italic max-w-sm"
            >
              {contentText(common.shortDescription)}
            </p>
            <p
              data-preview-field-path="common.footerDescription"
              className="text-sm text-muted-foreground leading-relaxed max-w-sm"
            >
              {contentText(common.footerDescription)}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <Badge variant="outline" className="text-[11px] rounded-full border-border/80 bg-background/50">
                <span data-preview-field-path="common.freeShippingBadge">
                  {contentText(common.freeShippingBadge)}
                </span>
              </Badge>
              <Badge variant="outline" className="text-[11px] rounded-full border-border/80 bg-background/50">
                <span data-preview-field-path="common.returnsBadge">
                  {contentText(common.returnsBadge)}
                </span>
              </Badge>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4
              data-preview-static="Section title for footer explore links"
              className="font-heading font-semibold text-foreground text-sm mb-4"
            >
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              {requiredPages.includes("products") && (
                <li>
                  <button
                    type="button"
                    data-target-page="products"
                    onClick={() => {
                      window.location.href = withBasePath(pageRoute("products"));
                    }}
                    className="hover:text-primary transition-colors text-left bg-transparent border-0 p-0 cursor-pointer"
                  >
                    <span data-preview-field-path="common.navLabels.products">
                      {contentText(navLabels.products) || "Products"}
                    </span>
                  </button>
                </li>
              )}
              {requiredPages.includes("about_us") && (
                <li>
                  <button
                    type="button"
                    data-target-page="about_us"
                    onClick={() => {
                      window.location.href = withBasePath(pageRoute("about_us"));
                    }}
                    className="hover:text-primary transition-colors text-left bg-transparent border-0 p-0 cursor-pointer"
                  >
                    <span data-preview-field-path="common.navLabels.about_us">
                      {contentText(navLabels.about_us) || "About Us"}
                    </span>
                  </button>
                </li>
              )}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4
              data-preview-static="Section title for footer company links"
              className="font-heading font-semibold text-foreground text-sm mb-4"
            >
              Company
            </h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              {requiredPages.includes("about_us") && (
                <li>
                  <button
                    type="button"
                    data-target-page="about_us"
                    onClick={() => {
                      window.location.href = withBasePath(pageRoute("about_us"));
                    }}
                    className="hover:text-primary transition-colors text-left bg-transparent border-0 p-0 cursor-pointer"
                  >
                    <span data-preview-field-path="common.navLabels.about_us">
                      {contentText(navLabels.about_us) || "About Us"}
                    </span>
                  </button>
                </li>
              )}
              {requiredPages.includes("testimonials") && (
                <li>
                  <button
                    type="button"
                    data-target-page="testimonials"
                    onClick={() => {
                      window.location.href = withBasePath(pageRoute("testimonials"));
                    }}
                    className="hover:text-primary transition-colors text-left bg-transparent border-0 p-0 cursor-pointer"
                  >
                    <span data-preview-field-path="common.navLabels.testimonials">
                      {contentText(navLabels.testimonials) || "Testimonials"}
                    </span>
                  </button>
                </li>
              )}
              {requiredPages.includes("contact") && (
                <li>
                  <button
                    type="button"
                    data-target-page="contact"
                    onClick={() => {
                      window.location.href = withBasePath(pageRoute("contact"));
                    }}
                    className="hover:text-primary transition-colors text-left bg-transparent border-0 p-0 cursor-pointer"
                  >
                    <span data-preview-field-path="common.navLabels.contact">
                      {contentText(navLabels.contact) || "Contact"}
                    </span>
                  </button>
                </li>
              )}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-3">
            <h4
              data-preview-field-path="common.newsletterTitle"
              className="font-heading font-semibold text-foreground text-sm"
            >
              {contentText(common.newsletterTitle)}
            </h4>
            <p
              data-preview-field-path="common.newsletterDescription"
              className="text-xs text-muted-foreground leading-relaxed"
            >
              {contentText(common.newsletterDescription)}
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  data-preview-static="Newsletter subscription email input"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-2xl pr-10 text-xs h-10 px-3 bg-background/80 border border-border/80 text-foreground focus:outline-none"
                  required
                />
                <button
                  type="submit"
                  data-preview-static="Newsletter subscription button"
                  className="absolute right-1 top-1 h-8 w-8 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 flex items-center justify-center"
                  aria-label="Subscribe"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()}{" "}
            <span data-preview-field-path="common.copyright">
              {contentText(common.copyright)}
            </span>
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              data-target-page="about_us"
              onClick={() => {
                window.location.href = withBasePath(pageRoute("about_us"));
              }}
              className="hover:text-foreground transition-colors bg-transparent border-0 p-0 cursor-pointer text-xs text-muted-foreground"
            >
              <span data-preview-static="Footer policy link">Privacy</span>
            </button>
            <button
              type="button"
              data-target-page="about_us"
              onClick={() => {
                window.location.href = withBasePath(pageRoute("about_us"));
              }}
              className="hover:text-foreground transition-colors bg-transparent border-0 p-0 cursor-pointer text-xs text-muted-foreground"
            >
              <span data-preview-static="Footer policy link">Terms</span>
            </button>
            <button
              type="button"
              data-target-page="contact"
              onClick={() => {
                window.location.href = withBasePath(pageRoute("contact"));
              }}
              className="hover:text-foreground transition-colors bg-transparent border-0 p-0 cursor-pointer text-xs text-muted-foreground"
            >
              <span data-preview-static="Footer help link">Help</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
