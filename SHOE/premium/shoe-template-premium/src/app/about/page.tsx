"use client";

import * as React from "react";
import Link from "next/link";
import { Sparkles, Leaf, Footprints, HeartHandshake, ShieldCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  useSiteData,
  contentObject,
  contentText,
  contentList,
} from "@/lib/siteDataContext";
import { withBasePath, pageRoute } from "@/lib/utils";

export default function AboutPage() {
  const siteData = useSiteData();
  const content = contentObject(siteData.content);
  const about = contentObject(content.about);
  const values = contentList(about.values);
  const team = contentList(about.team);

  const requiredPages =
    siteData.requirements?.requiredPages ??
    siteData.template?.structure?.pages ??
    ["home", "products", "about_us", "testimonials", "contact"];

  const workshopImage1 = contentText(about.workshopImage1);
  const workshopImage2 = contentText(about.workshopImage2);

  return (
    <div data-preview-page-key="about_us" className="space-y-20 md:space-y-28 py-8 md:py-12">
      {/* 1. Hero Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <Badge
            variant="outline"
            className="rounded-full px-3 py-0.5 text-xs text-primary border-primary/40 bg-primary/5"
          >
            <span data-preview-field-path="about.badge">
              {contentText(about.badge)}
            </span>
          </Badge>
          <h1
            data-preview-field-path="about.heading"
            className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.15]"
          >
            {contentText(about.heading)}
          </h1>
          <p
            data-preview-field-path="about.intro"
            className="text-base sm:text-lg text-muted-foreground leading-relaxed"
          >
            {contentText(about.intro)}
          </p>
        </div>

        {/* Editorial Photo Collage */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-12">
          <div className="md:col-span-7 rounded-3xl overflow-hidden aspect-[16/10] bg-secondary/50 border border-border/70 shadow-sm">
            {workshopImage1 ? (
              <img
                src={withBasePath(workshopImage1)}
                alt="Artisan craft workshop"
                data-preview-field-path="about.workshopImage1"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            ) : (
              <div className="w-full h-full bg-secondary/60 flex items-center justify-center text-xs text-muted-foreground">
                <span data-preview-field-path="about.workshopImage1">Workshop Image 1 Slot</span>
              </div>
            )}
          </div>
          <div className="md:col-span-5 rounded-3xl overflow-hidden aspect-[16/10] md:aspect-auto bg-secondary/50 border border-border/70 shadow-sm">
            {workshopImage2 ? (
              <img
                src={withBasePath(workshopImage2)}
                alt="Shoe stitching workshop"
                data-preview-field-path="about.workshopImage2"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            ) : (
              <div className="w-full h-full bg-secondary/60 flex items-center justify-center text-xs text-muted-foreground">
                <span data-preview-field-path="about.workshopImage2">Workshop Image 2 Slot</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. Brand Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <Badge
            variant="outline"
            className="rounded-full px-3 py-0.5 text-xs text-primary border-primary/40 bg-primary/5"
          >
            <span data-preview-field-path="about.valuesBadge">
              {contentText(about.valuesBadge)}
            </span>
          </Badge>
          <h2
            data-preview-field-path="about.valuesHeading"
            className="font-heading text-3xl sm:text-4xl font-bold text-foreground"
          >
            {contentText(about.valuesHeading)}
          </h2>
          <p
            data-preview-field-path="about.valuesSubheading"
            className="text-sm text-muted-foreground"
          >
            {contentText(about.valuesSubheading)}
          </p>
        </div>

        <div
          data-preview-list-path="about.values"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {values.map((rawVal, idx) => {
            const val = contentObject(rawVal);
            const icons = [Leaf, Footprints, HeartHandshake, ShieldCheck];
            const Icon = icons[idx % icons.length];

            return (
              <div
                key={idx}
                data-preview-item-path={`about.values[${idx}]`}
                className="bg-card rounded-3xl border border-border/70 p-6 shadow-2xs space-y-3 hover:border-primary/40 transition-colors"
              >
                <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </div>
                <h3
                  data-preview-field-path={`about.values[${idx}].title`}
                  className="font-heading text-lg font-bold text-foreground"
                >
                  {contentText(val.title)}
                </h3>
                <p
                  data-preview-field-path={`about.values[${idx}].description`}
                  className="text-xs sm:text-sm text-muted-foreground leading-relaxed"
                >
                  {contentText(val.description)}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Team Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <Badge
            variant="outline"
            className="rounded-full px-3 py-0.5 text-xs text-primary border-primary/40 bg-primary/5"
          >
            <span data-preview-field-path="about.teamBadge">
              {contentText(about.teamBadge)}
            </span>
          </Badge>
          <h2
            data-preview-field-path="about.teamHeading"
            className="font-heading text-3xl sm:text-4xl font-bold text-foreground"
          >
            {contentText(about.teamHeading)}
          </h2>
          <p
            data-preview-field-path="about.teamSubheading"
            className="text-sm text-muted-foreground"
          >
            {contentText(about.teamSubheading)}
          </p>
        </div>

        <div
          data-preview-list-path="about.team"
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {team.map((rawMember, idx) => {
            const member = contentObject(rawMember);
            const memberImageUrl = contentText(member.imageUrl);

            return (
              <div
                key={idx}
                data-preview-item-path={`about.team[${idx}]`}
                className="bg-card rounded-3xl border border-border/70 p-6 shadow-2xs text-center space-y-4 hover:shadow-md transition-shadow"
              >
                <div className="relative w-28 h-28 mx-auto rounded-full overflow-hidden ring-4 ring-primary/20 shadow-md">
                  {memberImageUrl ? (
                    <img
                      src={withBasePath(memberImageUrl)}
                      alt={contentText(member.name)}
                      data-preview-field-path={`about.team[${idx}].imageUrl`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div
                      data-preview-field-path={`about.team[${idx}].imageUrl`}
                      className="w-full h-full bg-secondary/60"
                    />
                  )}
                </div>
                <div>
                  <h3
                    data-preview-field-path={`about.team[${idx}].name`}
                    className="font-heading text-xl font-bold text-foreground"
                  >
                    {contentText(member.name)}
                  </h3>
                  <p
                    data-preview-field-path={`about.team[${idx}].role`}
                    className="text-xs font-semibold text-primary uppercase tracking-wider mt-0.5"
                  >
                    {contentText(member.role)}
                  </p>
                </div>
                <p
                  data-preview-field-path={`about.team[${idx}].bio`}
                  className="text-xs text-muted-foreground leading-relaxed"
                >
                  {contentText(member.bio)}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Warm Closing CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-secondary/50 border border-border/80 p-8 sm:p-14 text-center max-w-3xl mx-auto space-y-6">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto">
            <Sparkles className="w-6 h-6" />
          </div>
          <h2
            data-preview-field-path="about.ctaHeading"
            className="font-heading text-3xl sm:text-4xl font-bold text-foreground"
          >
            {contentText(about.ctaHeading)}
          </h2>
          <p
            data-preview-field-path="about.ctaDescription"
            className="text-sm sm:text-base text-muted-foreground max-w-lg mx-auto leading-relaxed"
          >
            {contentText(about.ctaDescription)}
          </p>
          <div className="pt-2">
            {requiredPages.includes("products") ? (
              <button
                type="button"
                data-target-page="products"
                onClick={() => {
                  window.location.href = withBasePath(pageRoute("products"));
                }}
                className="rounded-2xl bg-primary text-primary-foreground font-semibold px-8 h-12 shadow-md hover:bg-primary/90 inline-flex items-center justify-center border-0 cursor-pointer text-sm"
              >
                <span data-preview-field-path="about.ctaButtonLabel">
                  {contentText(about.ctaButtonLabel)}
                </span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>
            ) : (
              <span
                data-target-page="products"
                className="opacity-60 inline-flex items-center justify-center rounded-2xl bg-primary text-primary-foreground font-semibold px-8 h-12 text-sm"
                data-preview-field-path="about.ctaButtonLabel"
              >
                {contentText(about.ctaButtonLabel)}
              </span>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
