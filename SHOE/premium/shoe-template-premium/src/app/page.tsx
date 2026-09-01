"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, Shield, Heart, Award, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { ProductCard, type ProductItem } from "@/components/products/product-card";
import {
  useSiteData,
  contentObject,
  contentText,
  contentList,
} from "@/lib/siteDataContext";
import { withBasePath, pageRoute } from "@/lib/utils";

export default function HomePage() {
  const siteData = useSiteData();
  const content = contentObject(siteData.content);
  const home = contentObject(content.home);
  const common = contentObject(content.common);

  const carouselSlides = contentList(home.carouselSlides);
  const categories = contentList(content.categories);
  const products = contentList<ProductItem>(content.products);
  const promiseCards = contentList(home.promiseCards);
  const testimonials = contentList(content.testimonials);

  const requiredPages =
    siteData.requirements?.requiredPages ??
    siteData.template?.structure?.pages ??
    ["home", "products", "about_us", "testimonials", "contact"];

  const bannerImageUrl = contentText(home.bannerImageUrl);
  const currency = contentText(common.currency) || "$";

  return (
    <div data-preview-page-key="home" className="space-y-20 md:space-y-28 overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative pt-6 md:pt-12 pb-16 md:pb-24">
        {/* Soft decorative background blob */}
        <div className="absolute top-0 right-1/4 -z-10 w-[500px] h-[500px] bg-gradient-to-tr from-primary/20 via-amber-300/15 to-transparent rounded-full blur-3xl opacity-70 pointer-events-none" />
        <div className="absolute top-1/3 left-10 -z-10 w-[400px] h-[400px] bg-gradient-to-br from-orange-300/15 via-rose-200/10 to-transparent rounded-full blur-3xl opacity-60 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/80 border border-border/80 text-foreground text-xs font-medium backdrop-blur-xs">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span data-preview-field-path="home.announcementBadge">
                  {contentText(home.announcementBadge)}
                </span>
              </div>

              <h1
                data-preview-field-path="home.heroTitle"
                className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.12]"
              >
                {contentText(home.heroTitle)}
              </h1>

              <p
                data-preview-field-path="home.heroSubtitle"
                className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed"
              >
                {contentText(home.heroSubtitle)}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
                {requiredPages.includes("products") ? (
                  <button
                    type="button"
                    data-target-page="products"
                    onClick={() => {
                      window.location.href = withBasePath(pageRoute("products"));
                    }}
                    className="w-full sm:w-auto inline-flex items-center justify-center rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 h-12 shadow-md hover:shadow-lg transition-all border-0 cursor-pointer text-sm"
                  >
                    <span data-preview-field-path="home.primaryCtaLabel">
                      {contentText(home.primaryCtaLabel)}
                    </span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </button>
                ) : (
                  <span
                    data-target-page="products"
                    className="opacity-60 inline-flex items-center justify-center rounded-2xl bg-primary text-primary-foreground font-semibold px-8 h-12 text-sm"
                    data-preview-field-path="home.primaryCtaLabel"
                  >
                    {contentText(home.primaryCtaLabel)}
                  </span>
                )}

                {requiredPages.includes("about_us") ? (
                  <button
                    type="button"
                    data-target-page="about_us"
                    onClick={() => {
                      window.location.href = withBasePath(pageRoute("about_us"));
                    }}
                    className="w-full sm:w-auto inline-flex items-center justify-center rounded-2xl border border-border/80 bg-transparent text-foreground hover:bg-secondary/70 h-12 px-6 font-medium cursor-pointer text-sm"
                  >
                    <span data-preview-field-path="home.secondaryCtaLabel">
                      {contentText(home.secondaryCtaLabel)}
                    </span>
                  </button>
                ) : (
                  <span
                    data-target-page="about_us"
                    className="opacity-60 inline-flex items-center justify-center rounded-2xl border border-border/80 text-foreground h-12 px-6 text-sm"
                    data-preview-field-path="home.secondaryCtaLabel"
                  >
                    {contentText(home.secondaryCtaLabel)}
                  </span>
                )}
              </div>

              {/* Social proof pills */}
              <div className="pt-6 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    <img
                      data-preview-static="Decorative customer avatar"
                      className="w-7 h-7 rounded-full ring-2 ring-background object-cover"
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
                      alt="Customer"
                    />
                    <img
                      data-preview-static="Decorative customer avatar"
                      className="w-7 h-7 rounded-full ring-2 ring-background object-cover"
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80"
                      alt="Customer"
                    />
                    <img
                      data-preview-static="Decorative customer avatar"
                      className="w-7 h-7 rounded-full ring-2 ring-background object-cover"
                      src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=100&q=80"
                      alt="Customer"
                    />
                  </div>
                  <span data-preview-field-path="home.socialProofCount">
                    <strong>{contentText(home.socialProofCount)}</strong>
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-amber-500 font-semibold">
                  <span data-preview-field-path="home.socialProofRating">
                    {contentText(home.socialProofRating)}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Hero Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-primary/30 to-amber-300/30 blur-lg opacity-60" />

                <div className="relative rounded-3xl border border-border/80 bg-card p-4 shadow-xl overflow-hidden group">
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-secondary/50">
                    {bannerImageUrl ? (
                      <img
                        src={withBasePath(bannerImageUrl)}
                        alt={contentText(home.heroProductTitle)}
                        data-preview-field-path="home.bannerImageUrl"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    ) : (
                      <div className="w-full h-full bg-secondary/60 flex items-center justify-center text-xs text-muted-foreground">
                        <span data-preview-field-path="home.bannerImageUrl">Empty Banner Slot</span>
                      </div>
                    )}
                    <div className="absolute top-3 left-3">
                      <Badge className="bg-background/90 backdrop-blur-md text-foreground border border-border/60 text-xs px-3 py-1 rounded-full shadow-xs">
                        <span data-preview-field-path="home.heroPickBadge">
                          {contentText(home.heroPickBadge)}
                        </span>
                      </Badge>
                    </div>
                  </div>

                  <div className="p-4 flex items-center justify-between">
                    <div>
                      <h3
                        data-preview-field-path="home.heroProductTitle"
                        className="font-heading text-lg font-bold text-foreground"
                      >
                        {contentText(home.heroProductTitle)}
                      </h3>
                      <p
                        data-preview-field-path="home.heroProductSubtitle"
                        className="text-xs text-muted-foreground"
                      >
                        {contentText(home.heroProductSubtitle)}
                      </p>
                    </div>
                    {requiredPages.includes("products") ? (
                      <button
                        type="button"
                        data-target-page="products"
                        onClick={() => {
                          window.location.href = withBasePath(pageRoute("products"));
                        }}
                        className="rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 font-medium text-xs px-3 h-8 inline-flex items-center justify-center border-0 cursor-pointer"
                      >
                        <span data-preview-field-path="home.heroProductPrice">
                          {contentText(home.heroProductPrice)}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
                      </button>
                    ) : (
                      <span
                        data-preview-field-path="home.heroProductPrice"
                        className="font-bold text-primary text-sm"
                      >
                        {contentText(home.heroProductPrice)}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. IMAGE CAROUSEL SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <Badge
              variant="outline"
              className="mb-2 rounded-full px-3 py-0.5 text-xs text-primary border-primary/40 bg-primary/5"
            >
              <span data-preview-field-path="home.carouselBadge">
                {contentText(home.carouselBadge)}
              </span>
            </Badge>
            <h2
              data-preview-field-path="home.carouselHeading"
              className="font-heading text-3xl font-bold text-foreground"
            >
              {contentText(home.carouselHeading)}
            </h2>
          </div>
          <p
            data-preview-field-path="home.carouselSubheading"
            className="text-sm text-muted-foreground max-w-md"
          >
            {contentText(home.carouselSubheading)}
          </p>
        </div>

        <div data-preview-list-path="home.carouselSlides">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full relative"
          >
            <CarouselContent className="-ml-4">
              {carouselSlides.map((rawSlide, idx) => {
                const slide = contentObject(rawSlide);
                const slideImageUrl = contentText(slide.imageUrl);

                return (
                  <CarouselItem
                    key={idx}
                    data-preview-item-path={`home.carouselSlides[${idx}]`}
                    className="pl-4 md:basis-1/2 lg:basis-1/1"
                  >
                    <div className="relative overflow-hidden rounded-3xl border border-border/70 bg-gradient-to-br from-amber-500/10 to-orange-500/5 p-6 sm:p-10 lg:p-12 shadow-sm">
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                        <div className="md:col-span-7 space-y-4">
                          <Badge className="bg-primary/90 text-primary-foreground rounded-full text-xs font-semibold px-3 py-1">
                            <span
                              data-preview-field-path={`home.carouselSlides[${idx}].tag`}
                            >
                              {contentText(slide.tag)}
                            </span>
                          </Badge>
                          <h3
                            data-preview-field-path={`home.carouselSlides[${idx}].title`}
                            className="font-heading text-2xl sm:text-4xl font-bold text-foreground"
                          >
                            {contentText(slide.title)}
                          </h3>
                          <p
                            data-preview-field-path={`home.carouselSlides[${idx}].subtitle`}
                            className="text-sm sm:text-base text-muted-foreground leading-relaxed"
                          >
                            {contentText(slide.subtitle)}
                          </p>
                          <div className="pt-2">
                            {requiredPages.includes("products") ? (
                              <button
                                type="button"
                                data-target-page="products"
                                onClick={() => {
                                  window.location.href = withBasePath(pageRoute("products"));
                                }}
                                className="rounded-2xl bg-primary text-primary-foreground hover:bg-primary/90 font-medium px-6 h-11 shadow-xs inline-flex items-center justify-center border-0 cursor-pointer text-sm"
                              >
                                <span
                                  data-preview-field-path={`home.carouselSlides[${idx}].ctaLabel`}
                                >
                                  {contentText(slide.ctaLabel)}
                                </span>
                                <ArrowRight className="w-4 h-4 ml-2" />
                              </button>
                            ) : (
                              <span
                                data-target-page="products"
                                className="opacity-60 inline-flex items-center justify-center rounded-2xl bg-primary text-primary-foreground font-medium px-6 h-11 text-xs"
                                data-preview-field-path={`home.carouselSlides[${idx}].ctaLabel`}
                              >
                                {contentText(slide.ctaLabel)}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="md:col-span-5">
                          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-md bg-secondary/50">
                            {slideImageUrl ? (
                              <img
                                src={withBasePath(slideImageUrl)}
                                alt={contentText(slide.title)}
                                data-preview-field-path={`home.carouselSlides[${idx}].imageUrl`}
                                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                              />
                            ) : (
                              <div className="w-full h-full bg-secondary/60 flex items-center justify-center text-xs text-muted-foreground">
                                <span data-preview-field-path={`home.carouselSlides[${idx}].imageUrl`}>
                                  Slide Image Slot
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <div className="hidden sm:flex justify-end gap-2 mt-4">
              <CarouselPrevious className="static translate-y-0 rounded-full border-border/80 hover:bg-secondary" />
              <CarouselNext className="static translate-y-0 rounded-full border-border/80 hover:bg-secondary" />
            </div>
          </Carousel>
        </div>
      </section>

      {/* 3. CATEGORY SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <Badge
            variant="outline"
            className="rounded-full px-3 py-0.5 text-xs text-primary border-primary/40 bg-primary/5"
          >
            <span data-preview-field-path="home.categoriesBadge">
              {contentText(home.categoriesBadge)}
            </span>
          </Badge>
          <h2
            data-preview-field-path="home.categoriesHeading"
            className="font-heading text-3xl sm:text-4xl font-bold text-foreground"
          >
            {contentText(home.categoriesHeading)}
          </h2>
          <p
            data-preview-field-path="home.categoriesSubheading"
            className="text-sm text-muted-foreground"
          >
            {contentText(home.categoriesSubheading)}
          </p>
        </div>

        <div
          data-preview-list-path="categories"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {categories.map((rawCat, idx) => {
            const cat = contentObject(rawCat);
            const catImageUrl = contentText(cat.imageUrl);
            const catSlug = contentText(cat.slug);

            return (
              <div
                key={idx}
                data-preview-item-path={`categories[${idx}]`}
                className="group relative rounded-3xl overflow-hidden border border-border/70 bg-card shadow-2xs hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                {requiredPages.includes("products") ? (
                  <button
                    type="button"
                    data-target-page="products"
                    onClick={() => {
                      window.location.href = withBasePath(
                        `/products?category=${encodeURIComponent(catSlug)}`
                      );
                    }}
                    className="block w-full h-full p-0 border-0 bg-transparent cursor-pointer text-left"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden bg-secondary/40">
                      {catImageUrl ? (
                        <img
                          src={withBasePath(catImageUrl)}
                          alt={contentText(cat.name)}
                          data-preview-field-path={`categories[${idx}].imageUrl`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full bg-secondary/60 flex items-center justify-center text-xs text-muted-foreground">
                          <span data-preview-field-path={`categories[${idx}].imageUrl`}>
                            Category Image
                          </span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                      <div className="absolute bottom-4 inset-x-4 text-white">
                        <span
                          data-preview-field-path={`categories[${idx}].itemCount`}
                          className="text-[11px] font-medium tracking-wider uppercase opacity-80"
                        >
                          {contentText(cat.itemCount)}
                        </span>
                        <h3
                          data-preview-field-path={`categories[${idx}].name`}
                          className="font-heading text-xl font-bold text-white mb-1"
                        >
                          {contentText(cat.name)}
                        </h3>
                        <p
                          data-preview-field-path={`categories[${idx}].description`}
                          className="text-xs text-white/80 line-clamp-2 leading-relaxed mb-2"
                        >
                          {contentText(cat.description)}
                        </p>
                        <span
                          data-preview-static="Category card explore indicator"
                          className="text-xs font-semibold text-amber-300 flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                        >
                          Explore Category <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  </button>
                ) : (
                  <div className="relative aspect-[4/5] overflow-hidden bg-secondary/40">
                    {catImageUrl ? (
                      <img
                        src={withBasePath(catImageUrl)}
                        alt={contentText(cat.name)}
                        data-preview-field-path={`categories[${idx}].imageUrl`}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-secondary/60 flex items-center justify-center text-xs text-muted-foreground">
                        <span data-preview-field-path={`categories[${idx}].imageUrl`}>
                          Category Image
                        </span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                    <div className="absolute bottom-4 inset-x-4 text-white">
                      <span
                        data-preview-field-path={`categories[${idx}].itemCount`}
                        className="text-[11px] font-medium tracking-wider uppercase opacity-80"
                      >
                        {contentText(cat.itemCount)}
                      </span>
                      <h3
                        data-preview-field-path={`categories[${idx}].name`}
                        className="font-heading text-xl font-bold text-white mb-1"
                      >
                        {contentText(cat.name)}
                      </h3>
                      <p
                        data-preview-field-path={`categories[${idx}].description`}
                        className="text-xs text-white/80 line-clamp-2 leading-relaxed mb-2"
                      >
                        {contentText(cat.description)}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. BEST SELLERS / FEATURED GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <Badge
              variant="outline"
              className="mb-2 rounded-full px-3 py-0.5 text-xs text-primary border-primary/40 bg-primary/5"
            >
              <span data-preview-field-path="home.featuredProductsBadge">
                {contentText(home.featuredProductsBadge)}
              </span>
            </Badge>
            <h2
              data-preview-field-path="home.featuredProductsHeading"
              className="font-heading text-3xl sm:text-4xl font-bold text-foreground"
            >
              {contentText(home.featuredProductsHeading)}
            </h2>
          </div>
          {requiredPages.includes("products") && (
            <button
              type="button"
              data-target-page="products"
              onClick={() => {
                window.location.href = withBasePath(pageRoute("products"));
              }}
              data-preview-static="Home page products catalog section link"
              className="text-primary hover:text-primary/90 font-medium p-0 bg-transparent border-0 cursor-pointer flex items-center gap-1 text-sm"
            >
              View all shoes
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        <div
          data-preview-list-path="products"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {products.slice(0, 8).map((rawProd, idx) => {
            const prod = contentObject(rawProd);
            return (
              <ProductCard
                key={idx}
                product={{
                  id: contentText(prod.id),
                  name: contentText(prod.name),
                  description: contentText(prod.description),
                  price: Number(prod.price) || 0,
                  originalPrice: Number(prod.originalPrice) || undefined,
                  rating: Number(prod.rating) || 5,
                  reviewsCount: Number(prod.reviewsCount) || 0,
                  imageUrl: contentText(prod.imageUrl),
                  brand: contentText(prod.brand),
                  category: contentText(prod.category),
                  sizes: contentList(prod.sizes).map((s) => Number(contentText(s)) || 0),
                  colors: contentList(prod.colors).map(contentText),
                  inStock: Boolean(prod.inStock ?? true),
                  isNew: Boolean(prod.isNew),
                  isBestSeller: Boolean(prod.isBestSeller),
                }}
                index={idx}
                priority={idx < 4}
              />
            );
          })}
        </div>
      </section>

      {/* 5. BRAND CHARM / TRUST STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-border/80 bg-secondary/40 p-8 sm:p-12 lg:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3 text-center lg:text-left">
              <span
                data-preview-field-path="home.promiseTitle"
                className="font-heading font-semibold text-primary text-sm tracking-wide"
              >
                {contentText(home.promiseTitle)}
              </span>
              <h3
                data-preview-field-path="home.promiseHeading"
                className="font-heading text-2xl sm:text-3xl font-bold text-foreground leading-tight"
              >
                {contentText(home.promiseHeading)}
              </h3>
              <p
                data-preview-field-path="home.promiseDescription"
                className="text-sm text-muted-foreground leading-relaxed"
              >
                {contentText(home.promiseDescription)}
              </p>
            </div>

            <div
              data-preview-list-path="home.promiseCards"
              className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6"
            >
              {promiseCards.map((rawCard, idx) => {
                const card = contentObject(rawCard);
                const Icon = idx === 0 ? Award : idx === 1 ? Shield : Heart;
                const iconColor =
                  idx === 0
                    ? "bg-primary/10 text-primary"
                    : idx === 1
                    ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                    : "bg-rose-500/10 text-rose-500";

                return (
                  <div
                    key={idx}
                    data-preview-item-path={`home.promiseCards[${idx}]`}
                    className="rounded-2xl bg-card/80 p-5 border border-border/60 shadow-2xs space-y-2 text-center sm:text-left"
                  >
                    <div
                      className={`w-10 h-10 rounded-xl ${iconColor} flex items-center justify-center mx-auto sm:mx-0`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4
                      data-preview-field-path={`home.promiseCards[${idx}].title`}
                      className="font-heading font-semibold text-sm text-foreground"
                    >
                      {contentText(card.title)}
                    </h4>
                    <p
                      data-preview-field-path={`home.promiseCards[${idx}].description`}
                      className="text-xs text-muted-foreground leading-relaxed"
                    >
                      {contentText(card.description)}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIAL PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <Badge
              variant="outline"
              className="mb-2 rounded-full px-3 py-0.5 text-xs text-primary border-primary/40 bg-primary/5"
            >
              <span data-preview-field-path="home.testimonialsBadge">
                {contentText(home.testimonialsBadge)}
              </span>
            </Badge>
            <h2
              data-preview-field-path="home.testimonialsHeading"
              className="font-heading text-3xl sm:text-4xl font-bold text-foreground"
            >
              {contentText(home.testimonialsHeading)}
            </h2>
          </div>
          {requiredPages.includes("testimonials") && (
            <button
              type="button"
              data-target-page="testimonials"
              onClick={() => {
                window.location.href = withBasePath(pageRoute("testimonials"));
              }}
              data-preview-static="Home page customer reviews section link"
              className="text-primary hover:text-primary/90 font-medium p-0 bg-transparent border-0 cursor-pointer flex items-center gap-1 text-sm"
            >
              Read all customer reviews
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        <div
          data-preview-list-path="testimonials"
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {testimonials.slice(0, 3).map((rawItem, idx) => {
            const item = contentObject(rawItem);
            const avatarUrl = contentText(item.avatarUrl);
            const rating = Number(item.rating) || 5;

            return (
              <div
                key={idx}
                data-preview-item-path={`testimonials[${idx}]`}
                className="bg-card rounded-3xl border border-border/70 p-6 shadow-2xs flex flex-col justify-between space-y-4 hover:border-primary/40 transition-colors"
              >
                <div className="space-y-3">
                  <div
                    data-preview-field-path={`testimonials[${idx}].rating`}
                    className="flex items-center gap-1 text-amber-400"
                  >
                    {Array.from({ length: Math.min(5, Math.max(1, rating)) }).map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                  <p
                    data-preview-field-path={`testimonials[${idx}].quote`}
                    className="text-sm text-foreground/90 italic leading-relaxed"
                  >
                    “{contentText(item.quote)}”
                  </p>
                </div>

                <div className="pt-4 border-t border-border/50 flex items-center gap-3">
                  {avatarUrl ? (
                    <img
                      src={withBasePath(avatarUrl)}
                      alt={contentText(item.name)}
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
                      {contentText(item.name)}
                    </h4>
                    <p
                      data-preview-field-path={`testimonials[${idx}].shoePurchased`}
                      className="text-[11px] text-muted-foreground"
                    >
                      Purchased {contentText(item.shoePurchased)}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. NEWSLETTER CTA SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-primary via-amber-600 to-amber-700 text-white p-8 sm:p-12 lg:p-16 shadow-xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative max-w-2xl mx-auto text-center space-y-6">
            <div
              data-preview-static="Newsletter community member count badge"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs text-xs font-medium text-white"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Join 25,000+ SoleCharm Friends</span>
            </div>

            <h2
              data-preview-field-path="home.newsletterBannerTitle"
              className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight"
            >
              {contentText(home.newsletterBannerTitle)}
            </h2>

            <p
              data-preview-field-path="home.newsletterBannerSubtitle"
              className="text-sm sm:text-base text-white/85 leading-relaxed max-w-xl mx-auto"
            >
              {contentText(home.newsletterBannerSubtitle)}
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thank you for joining! Check your inbox for your 15% promo code.");
              }}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-2"
            >
              <input
                type="email"
                data-preview-static="Newsletter subscription email input"
                placeholder="Enter your email"
                required
                className="flex-1 px-4 py-3 rounded-2xl bg-white/90 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-white"
              />
              <Button
                type="submit"
                className="rounded-2xl bg-stone-900 hover:bg-black text-white font-semibold px-6 h-11 shadow-md"
              >
                <span data-preview-field-path="home.newsletterCtaLabel">
                  {contentText(home.newsletterCtaLabel)}
                </span>
              </Button>
            </form>
            <p
              data-preview-static="Newsletter privacy disclaimer note"
              className="text-[11px] text-white/70"
            >
              No spam ever. Unsubscribe with a single click at any time.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
