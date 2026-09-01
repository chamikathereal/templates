"use client";

import * as React from "react";
import Link from "next/link";
import {
  Star,
  MessageCircle,
  Truck,
  RotateCcw,
  ShieldCheck,
  Heart,
  Share2,
  Check,
  Sparkles,
  ArrowRight,
  ChevronLeft,
} from "lucide-react";
import { ProductCard, ProductItem } from "@/components/products/product-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { toast } from "sonner";
import {
  useSiteData,
  contentObject,
  contentText,
  contentNumber,
  contentList,
} from "@/lib/siteDataContext";
import { withBasePath, pageRoute } from "@/lib/utils";

interface ProductDetailClientProps {
  product: ProductItem;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const siteData = useSiteData();
  const content = contentObject(siteData.content);
  const common = contentObject(content.common);
  const allProducts = contentList<ProductItem>(content.products);

  const colors = Array.isArray(product.colors) ? product.colors : ["Standard"];
  const sizes = Array.isArray(product.sizes) ? product.sizes : [40];
  const images = Array.isArray(product.images) && product.images.length > 0
    ? (product.images as string[])
    : product.imageUrl
    ? [product.imageUrl]
    : [];

  const [selectedImage, setSelectedImage] = React.useState(0);
  const [selectedColor, setSelectedColor] = React.useState(colors[0] || "Standard");
  const [selectedSize, setSelectedSize] = React.useState(sizes[0] || 40);
  const [isWishlisted, setIsWishlisted] = React.useState(false);

  const category = contentText(product.category);
  const name = contentText(product.name);
  const brand = contentText(product.brand);
  const price = contentNumber(product.price);
  const originalPrice = product.originalPrice ? contentNumber(product.originalPrice) : null;
  const rating = contentNumber(product.rating) || 5;
  const reviewsCount = contentNumber(product.reviewsCount);
  const isNew = Boolean(product.isNew);
  const isBestSeller = Boolean(product.isBestSeller);
  const description = contentText(product.description);

  const currency = contentText(common.currency) || "$";
  const whatsappNumber = contentText(common.whatsappNumber) || "15559876543";

  const relatedProducts = allProducts.filter(
    (p) => contentText(p.category) === category && p.id !== product.id
  ).slice(0, 4);

  // Dynamic WhatsApp text formatting
  const rawMessage = `Hi! I'd like to order the ${name} (${selectedColor}, size ${selectedSize}) — ${currency}${price}. Is it available?`;
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    rawMessage
  )}`;

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Product link copied to clipboard!");
    }
  };

  const toggleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    toast.success(
      !isWishlisted
        ? `Added ${name} to your wishlist!`
        : `Removed ${name} from wishlist.`
    );
  };

  const mainDisplayImage = images[selectedImage] || images[0] || "";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-16">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs text-muted-foreground">
        <button
          type="button"
          data-target-page="home"
          onClick={() => {
            window.location.href = withBasePath(pageRoute("home"));
          }}
          className="hover:text-foreground transition-colors bg-transparent border-0 p-0 cursor-pointer text-xs text-muted-foreground"
        >
          <span data-preview-static="Product detail breadcrumb home link">Home</span>
        </button>
        <span>/</span>
        <button
          type="button"
          data-target-page="products"
          onClick={() => {
            window.location.href = withBasePath(pageRoute("products"));
          }}
          className="hover:text-foreground transition-colors bg-transparent border-0 p-0 cursor-pointer text-xs text-muted-foreground"
        >
          <span data-preview-static="Product detail breadcrumb products link">Products</span>
        </button>
        <span>/</span>
        <span data-preview-static="Product detail breadcrumb category label" className="hover:text-foreground transition-colors">
          {category}
        </span>
        <span>/</span>
        <span data-preview-static="Product detail breadcrumb current product name" className="text-foreground font-medium truncate">{name}</span>
      </nav>

      {/* Main Product Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Column: Image Gallery */}
        <div className="lg:col-span-7 space-y-4">
          {/* Main Large Image */}
          <div className="relative aspect-[4/3] sm:aspect-square w-full rounded-3xl overflow-hidden bg-secondary/40 border border-border/80 shadow-md">
            {mainDisplayImage ? (
              <img
                src={withBasePath(mainDisplayImage)}
                alt={`${name} view ${selectedImage + 1}`}
                data-preview-static="Product detail large showcase image"
                className="w-full h-full object-cover transition-all duration-300"
              />
            ) : (
              <div
                data-preview-static="Product detail empty showcase placeholder"
                className="w-full h-full bg-secondary/60 flex items-center justify-center text-sm text-muted-foreground"
              >
                Product Image
              </div>
            )}
            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {isNew && (
                <Badge
                  data-preview-static="Product detail new model badge"
                  className="bg-primary text-primary-foreground font-semibold px-3 py-1 rounded-full text-xs shadow-xs"
                >
                  New 2026 Model
                </Badge>
              )}
              {originalPrice && originalPrice > price && (
                <Badge
                  data-preview-static="Product detail discount percentage badge"
                  className="bg-amber-600 text-white font-semibold px-3 py-1 rounded-full text-xs shadow-xs"
                >
                  Sale -{Math.round(((originalPrice - price) / originalPrice) * 100)}%
                </Badge>
              )}
            </div>

            {/* Wishlist & Share floating actions */}
            <div className="absolute top-4 right-4 flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                data-preview-static="Product detail toggle wishlist button"
                onClick={toggleWishlist}
                className="h-9 w-9 rounded-full bg-background/80 backdrop-blur-md border-border/60 hover:bg-background shadow-xs text-foreground"
                aria-label="Wishlist"
              >
                <Heart
                  className={`w-4 h-4 transition-colors ${
                    isWishlisted ? "fill-rose-500 text-rose-500" : ""
                  }`}
                />
              </Button>
              <Button
                variant="outline"
                size="icon"
                data-preview-static="Product detail share link button"
                onClick={handleShare}
                className="h-9 w-9 rounded-full bg-background/80 backdrop-blur-md border-border/60 hover:bg-background shadow-xs text-foreground"
                aria-label="Share"
              >
                <Share2 className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  data-preview-static="Product detail thumbnail selector button"
                  onClick={() => setSelectedImage(idx)}
                  className={`relative w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all shrink-0 ${
                    selectedImage === idx
                      ? "border-primary ring-2 ring-primary/20 scale-105"
                      : "border-border/80 opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={withBasePath(img)}
                    alt={`Thumbnail ${idx + 1}`}
                    data-preview-static="Product detail thumbnail image"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Product Info & Order Options */}
        <div className="lg:col-span-5 space-y-6">
          {/* Brand & Title */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span
                data-preview-static="Product detail brand name label"
                className="text-xs uppercase font-bold tracking-widest text-primary"
              >
                {brand}
              </span>
              <div className="flex items-center gap-1.5 text-xs text-amber-500 font-semibold">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span data-preview-static="Product detail rating score">{rating}</span>
                <span data-preview-static="Product detail reviews count" className="text-muted-foreground font-normal">
                  ({reviewsCount} reviews)
                </span>
              </div>
            </div>

            <h1
              data-preview-static="Product detail heading name"
              className="font-heading text-3xl sm:text-4xl font-bold text-foreground"
            >
              {name}
            </h1>

            <div className="flex items-baseline gap-3 pt-1">
              <span
                data-preview-static="Product detail current price"
                className="font-bold text-3xl text-foreground"
              >
                {currency}{price}
              </span>
              {originalPrice && originalPrice > price && (
                <span
                  data-preview-static="Product detail original strikethrough price"
                  className="text-base line-through text-muted-foreground"
                >
                  {currency}{originalPrice}
                </span>
              )}
            </div>
          </div>

          <p
            data-preview-static="Product detail full description text"
            className="text-sm text-muted-foreground leading-relaxed"
          >
            {description}
          </p>

          {/* Color Selection */}
          {colors.length > 0 && (
            <div className="space-y-2.5 pt-2 border-t border-border/50">
              <div className="flex items-center justify-between text-xs">
                <span
                  data-preview-static="Product detail colorway section header"
                  className="font-bold uppercase tracking-wider text-muted-foreground"
                >
                  Colorway
                </span>
                <span
                  data-preview-static="Product detail currently selected color"
                  className="font-medium text-foreground"
                >
                  {selectedColor}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {colors.map((c) => (
                  <button
                    key={c}
                    type="button"
                    data-preview-static="Product detail color selector button"
                    onClick={() => setSelectedColor(c)}
                    className={`px-4 py-2 rounded-2xl text-xs font-medium border transition-all ${
                      selectedColor === c
                        ? "bg-primary text-primary-foreground border-primary shadow-xs font-bold"
                        : "bg-card text-foreground border-border/80 hover:bg-secondary"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Size Selection */}
          {sizes.length > 0 && (
            <div className="space-y-2.5 pt-2 border-t border-border/50">
              <div className="flex items-center justify-between text-xs">
                <span
                  data-preview-static="Product detail size section header"
                  className="font-bold uppercase tracking-wider text-muted-foreground"
                >
                  EU Size
                </span>
                <span
                  data-preview-static="Product detail currently selected size"
                  className="font-medium text-foreground"
                >
                  Size {selectedSize}
                </span>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                {sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    data-preview-static="Product detail shoe size selector button"
                    onClick={() => setSelectedSize(s)}
                    className={`h-11 rounded-2xl text-xs font-medium border transition-all ${
                      selectedSize === s
                        ? "bg-primary text-primary-foreground border-primary shadow-xs font-bold"
                        : "bg-card text-foreground border-border/80 hover:bg-secondary"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Primary Action Button: WhatsApp Concierge Order */}
          <div className="pt-4 space-y-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-preview-static="Product detail order via WhatsApp action button"
              className="block w-full"
            >
              <Button
                size="lg"
                data-preview-static="Product detail WhatsApp checkout action button"
                className="w-full rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold h-13 shadow-md hover:shadow-lg transition-all text-sm flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                Order via WhatsApp ({currency}{price})
              </Button>
            </a>
            <p
              data-preview-static="Product detail WhatsApp checkout reassurance note"
              className="text-[11px] text-center text-muted-foreground"
            >
              ⚡ Instant personal checkout with our shoe fitting guides. No card required upfront.
            </p>
          </div>

          {/* Trust points card */}
          <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-secondary/40 border border-border/60 text-xs">
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-primary shrink-0" />
              <span data-preview-static="Product detail complimentary shipping trust note">Complimentary Shipping</span>
            </div>
            <div className="flex items-center gap-2">
              <RotateCcw className="w-4 h-4 text-primary shrink-0" />
              <span data-preview-static="Product detail easy trials trust note">Easy 30-Day Trials</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="pt-12 border-t border-border/70 space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <h2
                data-preview-static="Product detail related items section heading"
                className="font-heading text-2xl sm:text-3xl font-bold text-foreground"
              >
                You Might Also Like
              </h2>
              <p
                data-preview-static="Product detail related items section description"
                className="text-xs sm:text-sm text-muted-foreground"
              >
                Handpicked companions in the {category} category.
              </p>
            </div>
            <button
              type="button"
              data-target-page="products"
              onClick={() => {
                window.location.href = withBasePath(
                  `/products?category=${encodeURIComponent(category)}`
                );
              }}
              data-preview-static="Product detail view all in category link"
              className="text-primary hover:text-primary/90 text-xs font-medium p-0 flex items-center gap-1 bg-transparent border-0 cursor-pointer"
            >
              View all {category}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p, idx) => (
              <ProductCard key={idx} product={p} index={idx} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
