"use client";

import * as React from "react";
import Link from "next/link";
import { Star, Eye, MessageCircle, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn, withBasePath } from "@/lib/utils";
import {
  useSiteData,
  contentObject,
  contentText,
  contentNumber,
} from "@/lib/siteDataContext";

export interface ProductItem {
  id?: string;
  name?: string;
  brand?: string;
  category?: string;
  price?: number;
  originalPrice?: number;
  colors?: string[];
  sizes?: number[];
  imageUrl?: string;
  rating?: number;
  reviewsCount?: number;
  isNew?: boolean;
  isBestSeller?: boolean;
  description?: string;
  [key: string]: unknown;
}

interface ProductCardProps {
  product: ProductItem;
  index?: number;
  priority?: boolean;
}

export function ProductCard({
  product,
  index,
  priority = false,
}: ProductCardProps) {
  const siteData = useSiteData();
  const common = contentObject(contentObject(siteData.content).common);
  const currency = contentText(common.currency) || "$";
  const whatsappNumber = contentText(common.whatsappNumber) || "15559876543";

  const name = contentText(product.name);
  const brand = contentText(product.brand);
  const category = contentText(product.category);
  const price = contentNumber(product.price);
  const originalPrice = product.originalPrice ? contentNumber(product.originalPrice) : null;
  const rating = contentNumber(product.rating) || 5;
  const reviewsCount = contentNumber(product.reviewsCount);
  const imageUrl = contentText(product.imageUrl);
  const isNew = Boolean(product.isNew);
  const isBestSeller = Boolean(product.isBestSeller);

  const defaultColor = product.colors?.[0] || "Standard";
  const defaultSize = product.sizes?.[0] || 40;
  const whatsappText = encodeURIComponent(
    `Hi! I'd like to order the ${name} (${defaultColor}, size ${defaultSize}) — ${currency}${price}. Is it available?`
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappText}`;

  return (
    <div
      data-preview-item-path={`products[${index}]`}
      className="group relative flex flex-col bg-card rounded-3xl border border-border/70 p-3 sm:p-3.5 shadow-2xs hover:shadow-lg hover:border-primary/40 transition-all duration-300 transform-gpu hover:-translate-y-1"
    >
      {/* Image container */}
      <div className="relative aspect-square w-full rounded-2xl bg-secondary/40">
        <button
          type="button"
          data-target-page="products"
          onClick={() => {
            window.location.href = withBasePath(
              product.id ? `/products/${product.id}` : "/products"
            );
          }}
          className="block w-full h-full p-0 border-0 bg-transparent cursor-pointer text-left"
        >
          {imageUrl ? (
            <img
              src={withBasePath(imageUrl)}
              alt={name}
              loading={priority ? "eager" : "lazy"}
              data-preview-field-path={`products[${index}].imageUrl`}
              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full bg-secondary/60 flex items-center justify-center text-xs text-muted-foreground">
              <span data-preview-field-path={`products[${index}].imageUrl`}>
                No image
              </span>
            </div>
          )}
        </button>

        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 z-10 pointer-events-none">
          {isNew && (
            <Badge
              data-preview-field-path={`products[${index}].isNew`}
              className="bg-primary/95 text-primary-foreground font-semibold px-2.5 py-0.5 rounded-full shadow-2xs text-[11px] border-none backdrop-blur-xs"
            >
              New Drop
            </Badge>
          )}
          {originalPrice && originalPrice > price && (
            <Badge
              data-preview-static="Product discount percentage badge"
              className="bg-amber-600/90 text-white font-semibold px-2.5 py-0.5 rounded-full shadow-2xs text-[11px] border-none backdrop-blur-xs"
            >
              Sale -{Math.round(((originalPrice - price) / originalPrice) * 100)}%
            </Badge>
          )}
          {isBestSeller && (
            <Badge
              variant="secondary"
              data-preview-field-path={`products[${index}].isBestSeller`}
              className="bg-background/90 text-foreground font-medium px-2 py-0.5 rounded-full text-[10px] shadow-2xs border border-border/40 backdrop-blur-xs"
            >
              Bestseller
            </Badge>
          )}
        </div>

        {/* Quick View Floating Action on Desktop */}
        <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 z-10 pointer-events-auto">
          <button
            type="button"
            data-target-page="products"
            onClick={() => {
              window.location.href = withBasePath(
                product.id ? `/products/${product.id}` : "/products"
              );
            }}
            className="flex-1 border-0 p-0 bg-transparent cursor-pointer"
          >
            <Button
              size="sm"
              data-preview-static="Product quick view button"
              className="w-full rounded-xl bg-background/90 text-foreground hover:bg-background shadow-md backdrop-blur-md text-xs font-medium h-9 border border-border/50"
            >
              <Eye className="w-3.5 h-3.5 mr-1 text-primary" />
              Quick View
            </Button>
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-preview-static="Product order via WhatsApp action button"
            title="Order via WhatsApp"
            className="inline-flex items-center justify-center h-9 w-9 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-md transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Info Section */}
      <div className="pt-3.5 pb-1 px-1 flex flex-col flex-1">
        <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
          <div className="flex items-center gap-1.5">
            <span
              data-preview-field-path={`products[${index}].brand`}
              className="font-medium tracking-wide uppercase text-[10px]"
            >
              {brand}
            </span>
            {category && (
              <>
                <span>•</span>
                <span
                  data-preview-field-path={`products[${index}].category`}
                  className="text-[10px] text-muted-foreground"
                >
                  {category}
                </span>
              </>
            )}
          </div>
          <div className="flex items-center gap-1 text-amber-500 font-medium">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span data-preview-field-path={`products[${index}].rating`}>
              {rating}
            </span>
            <span
              data-preview-field-path={`products[${index}].reviewsCount`}
              className="text-muted-foreground text-[11px]"
            >
              ({reviewsCount})
            </span>
          </div>
        </div>

        <button
          type="button"
          data-target-page="products"
          onClick={() => {
            window.location.href = withBasePath(
              product.id ? `/products/${product.id}` : "/products"
            );
          }}
          className="font-heading text-base font-semibold text-foreground hover:text-primary transition-colors line-clamp-1 mb-1 text-left bg-transparent border-0 p-0 cursor-pointer"
        >
          <span data-preview-field-path={`products[${index}].name`}>
            {name}
          </span>
        </button>

        <p
          data-preview-field-path={`products[${index}].description`}
          className="text-xs text-muted-foreground line-clamp-1 mb-3"
        >
          {contentText(product.description)}
        </p>

        {/* Price & Details footer */}
        <div className="mt-auto pt-2 border-t border-border/40 flex items-center justify-between">
          <div className="flex items-baseline gap-1.5">
            <span
              data-preview-field-path={`products[${index}].price`}
              className="font-bold text-base text-foreground"
            >
              {currency}{price}
            </span>
            {originalPrice && (
              <span
                data-preview-field-path={`products[${index}].originalPrice`}
                className="text-xs line-through text-muted-foreground"
              >
                {currency}{originalPrice}
              </span>
            )}
          </div>

          <button
            type="button"
            data-target-page="products"
            onClick={() => {
              window.location.href = withBasePath(
                product.id ? `/products/${product.id}` : "/products"
              );
            }}
            className="text-xs font-medium text-primary hover:text-primary/80 flex items-center gap-0.5 group/link bg-transparent border-0 p-0 cursor-pointer"
          >
            <span data-preview-static="Product card details link label">Details</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}
