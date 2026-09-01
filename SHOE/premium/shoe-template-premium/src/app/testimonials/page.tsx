"use client";

import * as React from "react";
import Link from "next/link";
import { Star, Quote, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  useSiteData,
  contentObject,
  contentText,
  contentList,
  contentNumber,
} from "@/lib/siteDataContext";
import { withBasePath, pageRoute } from "@/lib/utils";

export default function TestimonialsPage() {
  const siteData = useSiteData();
  const content = contentObject(siteData.content);
  const testimonialsPage = contentObject(content.testimonialsPage);
  const testimonials = contentList(content.testimonials);

  const requiredPages =
    siteData.requirements?.requiredPages ??
    siteData.template?.structure?.pages ??
    ["home", "products", "about_us", "testimonials", "contact"];

  const featuredReview = testimonials[0] ? contentObject(testimonials[0]) : null;
  const featuredAvatarUrl = featuredReview ? contentText(featuredReview.avatarUrl) : "";
  const featuredRating = featuredReview ? contentNumber(featuredReview.rating) || 5 : 5;

  return (
    <div
      data-preview-page-key="testimonials"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-16"
    >
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <Badge
          variant="outline"
          className="rounded-full px-3 py-0.5 text-xs text-primary border-primary/40 bg-primary/5"
        >
          <span data-preview-field-path="testimonialsPage.badge">
            {contentText(testimonialsPage.badge)}
          </span>
        </Badge>
        <h1
          data-preview-field-path="testimonialsPage.heading"
          className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground"
        >
          {contentText(testimonialsPage.heading)}
        </h1>
        <p
          data-preview-field-path="testimonialsPage.intro"
          className="text-sm sm:text-base text-muted-foreground leading-relaxed"
        >
          {contentText(testimonialsPage.intro)}
        </p>
      </div>

      {/* Featured Highlight Review Card */}
      {featuredReview && (
        <div className="relative rounded-3xl bg-gradient-to-br from-secondary/80 to-card border border-border/80 p-8 sm:p-12 shadow-md">
          <Quote className="absolute top-6 right-8 w-20 h-20 text-primary/10 pointer-events-none" />
          <div className="max-w-3xl space-y-6">
            <Badge className="bg-primary text-primary-foreground font-semibold px-3 py-1 rounded-full text-xs">
              <span data-preview-field-path="testimonialsPage.featuredHeading">
                ★ {contentText(testimonialsPage.featuredHeading)}
              </span>
            </Badge>

            <div className="flex items-center gap-1 text-amber-500">
              {Array.from({ length: featuredRating }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
              ))}
            </div>

            <blockquote
              data-preview-field-path="testimonials[0].quote"
              className="font-heading text-xl sm:text-2xl lg:text-3xl text-foreground font-medium leading-snug"
            >
              “{contentText(featuredReview.quote)}”
            </blockquote>

            <div className="flex items-center gap-4 pt-2">
              {featuredAvatarUrl ? (
                <img
                  src={withBasePath(featuredAvatarUrl)}
                  alt={contentText(featuredReview.name)}
                  data-preview-field-path="testimonials[0].avatarUrl"
                  className="w-14 h-14 rounded-full object-cover ring-4 ring-primary/20 shadow-xs"
                />
              ) : (
                <div
                  data-preview-field-path="testimonials[0].avatarUrl"
                  className="w-14 h-14 rounded-full bg-secondary/60"
                />
              )}
              <div>
                <h3
                  data-preview-field-path="testimonials[0].name"
                  className="font-heading font-bold text-lg text-foreground"
                >
                  {contentText(featuredReview.name)}
                </h3>
                <p className="text-xs text-muted-foreground">
                  <span data-preview-field-path="testimonials[0].location">
                    {contentText(featuredReview.location)}
                  </span>
                  {" "}
                  <span data-preview-static="Testimonials verified purchase label">• Verified purchase:</span>
                  {" "}
                  <span
                    data-preview-field-path="testimonials[0].shoePurchased"
                    className="font-medium text-foreground"
                  >
                    {contentText(featuredReview.shoePurchased)}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Testimonials Grid */}
      <div
        data-preview-list-path="testimonials"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {testimonials.map((rawReview, idx) => {
          const review = contentObject(rawReview);
          const avatarUrl = contentText(review.avatarUrl);
          const rating = contentNumber(review.rating) || 5;

          return (
            <div
              key={idx}
              data-preview-item-path={`testimonials[${idx}]`}
              className="bg-card rounded-3xl border border-border/70 p-6 sm:p-8 shadow-2xs flex flex-col justify-between space-y-6 hover:border-primary/40 hover:shadow-md transition-all duration-300"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span
                    data-preview-field-path={`testimonials[${idx}].rating`}
                    className="flex items-center gap-1 text-amber-400"
                  >
                    {Array.from({ length: Math.min(5, Math.max(1, rating)) }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </span>
                  <span
                    data-preview-field-path={`testimonials[${idx}].date`}
                    className="text-[11px] text-muted-foreground"
                  >
                    {contentText(review.date)}
                  </span>
                </div>

                <p
                  data-preview-field-path={`testimonials[${idx}].quote`}
                  className="text-sm text-foreground/90 leading-relaxed italic"
                >
                  “{contentText(review.quote)}”
                </p>
              </div>

              <div className="pt-4 border-t border-border/60 flex items-center gap-3">
                {avatarUrl ? (
                  <img
                    src={withBasePath(avatarUrl)}
                    alt={contentText(review.name)}
                    data-preview-field-path={`testimonials[${idx}].avatarUrl`}
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-primary/20"
                  />
                ) : (
                  <div
                    data-preview-field-path={`testimonials[${idx}].avatarUrl`}
                    className="w-10 h-10 rounded-full bg-secondary/60"
                  />
                )}
                <div>
                  <h4
                    data-preview-field-path={`testimonials[${idx}].name`}
                    className="font-heading font-semibold text-sm text-foreground"
                  >
                    {contentText(review.name)}
                  </h4>
                  <p className="text-[11px] text-muted-foreground">
                    <span data-preview-field-path={`testimonials[${idx}].location`}>
                      {contentText(review.location)}
                    </span>{" "}
                    •{" "}
                    <span data-preview-field-path={`testimonials[${idx}].shoePurchased`}>
                      {contentText(review.shoePurchased)}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <div className="rounded-3xl bg-secondary/50 border border-border/80 p-8 text-center max-w-xl mx-auto space-y-4">
        <h3
          data-preview-field-path="testimonialsPage.bottomCtaHeading"
          className="font-heading text-2xl font-bold text-foreground"
        >
          {contentText(testimonialsPage.bottomCtaHeading)}
        </h3>
        <p
          data-preview-field-path="testimonialsPage.bottomCtaDescription"
          className="text-xs text-muted-foreground"
        >
          {contentText(testimonialsPage.bottomCtaDescription)}
        </p>
        <div>
          {requiredPages.includes("products") ? (
            <button
              type="button"
              data-target-page="products"
              onClick={() => {
                window.location.href = withBasePath(pageRoute("products"));
              }}
              className="rounded-2xl bg-primary text-primary-foreground font-medium px-6 h-10 text-xs shadow-xs inline-flex items-center justify-center border-0 cursor-pointer"
            >
              <span data-preview-field-path="testimonialsPage.bottomCtaButton">
                {contentText(testimonialsPage.bottomCtaButton)}
              </span>
              <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </button>
          ) : (
            <span
              data-target-page="products"
              className="opacity-60 inline-flex items-center justify-center rounded-2xl bg-primary text-primary-foreground font-medium px-6 h-10 text-xs"
              data-preview-field-path="testimonialsPage.bottomCtaButton"
            >
              {contentText(testimonialsPage.bottomCtaButton)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
