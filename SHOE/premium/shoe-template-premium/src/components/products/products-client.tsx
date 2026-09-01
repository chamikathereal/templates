"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, RotateCcw, Sparkles } from "lucide-react";
import { ProductCard } from "@/components/products/product-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  useSiteData,
  contentObject,
  contentText,
  contentNumber,
  contentList,
} from "@/lib/siteDataContext";

const ALL_SIZES = [26, 28, 30, 32, 34, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46];

export function ProductsClient() {
  const siteData = useSiteData();
  const content = contentObject(siteData.content);
  const common = contentObject(content.common);
  const productsPage = contentObject(content.productsPage);

  const rawProducts = contentList(content.products);
  const rawCategories = contentList(content.categories);

  const currency = contentText(common.currency) || "$";

  // Filter States
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedCategories, setSelectedCategories] = React.useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = React.useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = React.useState<number[]>([]);
  const [priceRange, setPriceRange] = React.useState<[number, number]>([40, 250]);
  const [onlySale, setOnlySale] = React.useState(false);
  const [onlyNew, setOnlyNew] = React.useState(false);
  const [sortBy, setSortBy] = React.useState("featured");
  const [mobileFilterOpen, setMobileFilterOpen] = React.useState(false);

  // Sync category from URL param if present (client-side only, avoids Suspense SSR bailout)
  React.useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const categoryParam = params.get("category");
      if (categoryParam) {
        setSelectedCategories([categoryParam]);
      }
    }
  }, []);

  // Derived available brands from products
  const brands = React.useMemo(() => {
    const set = new Set<string>();
    rawProducts.forEach((p) => {
      const b = contentText(contentObject(p).brand);
      if (b) set.add(b);
    });
    return Array.from(set);
  }, [rawProducts]);

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const toggleSize = (size: number) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategories([]);
    setSelectedBrands([]);
    setSelectedSizes([]);
    setPriceRange([40, 250]);
    setOnlySale(false);
    setOnlyNew(false);
    setSortBy("featured");
  };

  const activeFiltersCount =
    (selectedCategories.length > 0 ? 1 : 0) +
    (selectedBrands.length > 0 ? 1 : 0) +
    (selectedSizes.length > 0 ? 1 : 0) +
    (onlySale ? 1 : 0) +
    (onlyNew ? 1 : 0) +
    (searchQuery ? 1 : 0) +
    (priceRange[0] > 40 || priceRange[1] < 250 ? 1 : 0);

  // Filter & Sort Logic
  const filteredProducts = React.useMemo(() => {
    return rawProducts
      .map((p, originalIndex) => ({
        product: contentObject(p),
        originalIndex,
      }))
      .filter(({ product }) => {
        const name = contentText(product.name);
        const description = contentText(product.description);
        const brand = contentText(product.brand);
        const category = contentText(product.category);
        const price = contentNumber(product.price);
        const originalPrice = product.originalPrice ? contentNumber(product.originalPrice) : null;
        const isNew = Boolean(product.isNew);
        const sizes = Array.isArray(product.sizes) ? (product.sizes as number[]) : [];

        // Search
        if (
          searchQuery &&
          !name.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !description.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !brand.toLowerCase().includes(searchQuery.toLowerCase())
        ) {
          return false;
        }
        // Category
        if (
          selectedCategories.length > 0 &&
          !selectedCategories.includes(category)
        ) {
          return false;
        }
        // Brand
        if (selectedBrands.length > 0 && !selectedBrands.includes(brand)) {
          return false;
        }
        // Size
        if (
          selectedSizes.length > 0 &&
          !selectedSizes.some((s) => sizes.includes(s))
        ) {
          return false;
        }
        // Price
        if (price < priceRange[0] || price > priceRange[1]) {
          return false;
        }
        // On Sale
        if (onlySale && !originalPrice) {
          return false;
        }
        // New
        if (onlyNew && !isNew) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        const priceA = contentNumber(a.product.price);
        const priceB = contentNumber(b.product.price);
        const ratingA = contentNumber(a.product.rating);
        const ratingB = contentNumber(b.product.rating);
        const isNewA = Boolean(a.product.isNew);
        const isNewB = Boolean(b.product.isNew);

        if (sortBy === "price-asc") return priceA - priceB;
        if (sortBy === "price-desc") return priceB - priceA;
        if (sortBy === "rating") return ratingB - ratingA;
        if (sortBy === "newest") return (isNewB ? 1 : 0) - (isNewA ? 1 : 0);
        return 0; // default featured
      });
  }, [
    rawProducts,
    searchQuery,
    selectedCategories,
    selectedBrands,
    selectedSizes,
    priceRange,
    onlySale,
    onlyNew,
    sortBy,
  ]);

  // Render filter control sidebar/sheet
  const filterControls = (
    <div className="space-y-6">
      {/* Active filters header */}
      <div className="flex items-center justify-between pb-3 border-b border-border/70">
        <h3
          data-preview-static="Catalog filter sidebar title"
          className="font-heading font-semibold text-base text-foreground flex items-center gap-2"
        >
          <SlidersHorizontal className="w-4 h-4 text-primary" />
          Filter Footwear
        </h3>
        {activeFiltersCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            data-preview-static="Catalog reset all filters button"
            onClick={resetFilters}
            className="text-xs text-primary hover:text-primary/80 h-7 px-2 font-medium"
          >
            <RotateCcw className="w-3 h-3 mr-1" />
            Reset All
          </Button>
        )}
      </div>

      {/* Category Checkboxes */}
      <div className="space-y-3">
        <label
          data-preview-static="Catalog filter category section label"
          className="text-xs font-bold uppercase tracking-wider text-muted-foreground"
        >
          Categories
        </label>
        <div className="space-y-2">
          {rawCategories.map((rawCat) => {
            const cat = contentObject(rawCat);
            const catSlug = contentText(cat.slug) || contentText(cat.name);
            const catName = contentText(cat.name);
            const checked = selectedCategories.includes(catSlug);
            const count = rawProducts.filter(
              (p) => contentText(contentObject(p).category) === catSlug
            ).length;

            return (
              <label
                key={catSlug}
                data-preview-static="Catalog filter category option checkbox label"
                className="flex items-center justify-between text-sm text-foreground/90 hover:text-foreground cursor-pointer select-none group"
              >
                <div className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    data-preview-static="Catalog filter category checkbox input"
                    checked={checked}
                    onChange={() => toggleCategory(catSlug)}
                    className="w-4 h-4 rounded-md border-border accent-primary focus:ring-primary"
                  />
                  <span className={checked ? "font-semibold text-primary" : ""}>
                    {catName}
                  </span>
                </div>
                <span className="text-[11px] text-muted-foreground">
                  {count}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Price Range Slider */}
      <div className="space-y-3 pt-3 border-t border-border/50">
        <div className="flex justify-between items-center text-xs">
          <span
            data-preview-static="Catalog filter price range section label"
            className="font-bold uppercase tracking-wider text-muted-foreground"
          >
            Price Range
          </span>
          <span
            data-preview-static="Catalog filter price range current value"
            className="font-semibold text-foreground"
          >
            {currency}{priceRange[0]} – {currency}{priceRange[1]}
          </span>
        </div>
        <Slider
          data-preview-static="Catalog price range slider control"
          value={[priceRange[0], priceRange[1]]}
          min={40}
          max={250}
          step={5}
          onValueChange={(val) => {
            if (Array.isArray(val) && val.length === 2) {
              setPriceRange([val[0], val[1]]);
            }
          }}
          className="py-2"
        />
      </div>

      {/* Brands */}
      {brands.length > 0 && (
        <div className="space-y-3 pt-3 border-t border-border/50">
          <label
            data-preview-static="Catalog filter brand section label"
            className="text-xs font-bold uppercase tracking-wider text-muted-foreground"
          >
            Brand Label
          </label>
          <div className="space-y-2">
            {brands.map((brand) => {
              const checked = selectedBrands.includes(brand);
              const count = rawProducts.filter(
                (p) => contentText(contentObject(p).brand) === brand
              ).length;

              return (
                <label
                  key={brand}
                  data-preview-static="Catalog filter brand option checkbox label"
                  className="flex items-center justify-between text-sm text-foreground/90 cursor-pointer select-none"
                >
                  <div className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      data-preview-static="Catalog filter brand checkbox input"
                      checked={checked}
                      onChange={() => toggleBrand(brand)}
                      className="w-4 h-4 rounded-md border-border accent-primary"
                    />
                    <span className={checked ? "font-semibold text-primary" : ""}>
                      {brand}
                    </span>
                  </div>
                  <span className="text-[11px] text-muted-foreground">
                    {count}
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      )}

      {/* Sizes Grid */}
      <div className="space-y-3 pt-3 border-t border-border/50">
        <label
          data-preview-static="Catalog filter shoe size section label"
          className="text-xs font-bold uppercase tracking-wider text-muted-foreground"
        >
          EU Shoe Size
        </label>
        <div className="grid grid-cols-4 gap-1.5">
          {ALL_SIZES.map((size) => {
            const isSelected = selectedSizes.includes(size);
            return (
              <button
                key={size}
                type="button"
                data-preview-static="Catalog shoe size selector button"
                onClick={() => toggleSize(size)}
                className={`h-8 rounded-xl text-xs font-medium border transition-all ${
                  isSelected
                    ? "bg-primary text-primary-foreground border-primary shadow-2xs font-bold"
                    : "bg-background text-foreground/80 border-border/80 hover:bg-secondary hover:text-foreground"
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      {/* Toggle Badges: On Sale / New */}
      <div className="space-y-2.5 pt-3 border-t border-border/50">
        <label
          data-preview-static="Catalog special filter flags label"
          className="text-xs font-bold uppercase tracking-wider text-muted-foreground"
        >
          Special Filters
        </label>
        <div className="flex flex-col gap-2">
          <label
            data-preview-static="Catalog sale filter checkbox label"
            className="flex items-center gap-2.5 text-sm cursor-pointer select-none"
          >
            <input
              type="checkbox"
              data-preview-static="Catalog sale filter checkbox input"
              checked={onlySale}
              onChange={(e) => setOnlySale(e.target.checked)}
              className="w-4 h-4 rounded-md accent-primary"
            />
            <span>On Sale Only</span>
          </label>
          <label
            data-preview-static="Catalog new drop filter checkbox label"
            className="flex items-center gap-2.5 text-sm cursor-pointer select-none"
          >
            <input
              type="checkbox"
              data-preview-static="Catalog new drop filter checkbox input"
              checked={onlyNew}
              onChange={(e) => setOnlyNew(e.target.checked)}
              className="w-4 h-4 rounded-md accent-primary"
            />
            <span>New Arrivals Only</span>
          </label>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Page Header */}
      <div className="mb-8 space-y-3">
        <Badge
          variant="outline"
          className="rounded-full px-3 py-0.5 text-xs text-primary border-primary/40 bg-primary/5"
        >
          <span data-preview-field-path="productsPage.badge">
            {contentText(productsPage.badge)}
          </span>
        </Badge>
        <h1
          data-preview-field-path="productsPage.heading"
          className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground"
        >
          {contentText(productsPage.heading)}
        </h1>
        <p
          data-preview-field-path="productsPage.intro"
          className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed"
        >
          {contentText(productsPage.intro)}
        </p>
      </div>

      {/* Search & Sort Toolbar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-3xl bg-card border border-border/70 shadow-2xs mb-8">
        {/* Search Bar */}
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            data-preview-static="Catalog live search query input field"
            placeholder="Search runner, boot, linen..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 rounded-2xl h-10 bg-background/80 border border-border/80 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto">
          {/* Mobile Filter Sheet Button */}
          <Sheet open={mobileFilterOpen} onOpenChange={setMobileFilterOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  data-preview-static="Mobile catalog filter trigger button"
                  className="lg:hidden rounded-2xl border-border/80 text-foreground h-10 px-4 flex items-center gap-2"
                >
                  <SlidersHorizontal className="w-4 h-4 text-primary" />
                  Filters
                  {activeFiltersCount > 0 && (
                    <Badge className="h-5 w-5 p-0 rounded-full bg-primary text-white flex items-center justify-center text-[10px]">
                      {activeFiltersCount}
                    </Badge>
                  )}
                </Button>
              }
            />
            <SheetContent
              side="left"
              className="w-[320px] p-6 overflow-y-auto rounded-r-3xl"
            >
              <SheetHeader className="mb-4 text-left">
                <SheetTitle className="font-heading text-lg">
                  Filter Products
                </SheetTitle>
              </SheetHeader>
              {filterControls}
              <Button
                onClick={() => setMobileFilterOpen(false)}
                data-preview-static="Mobile filter apply action button"
                className="w-full mt-6 rounded-2xl bg-primary text-primary-foreground h-11 font-medium"
              >
                Apply Filters ({filteredProducts.length})
              </Button>
            </SheetContent>
          </Sheet>

          {/* Sort Select */}
          <div className="flex items-center gap-2">
            <span
              data-preview-static="Catalog sort selector label"
              className="text-xs text-muted-foreground whitespace-nowrap hidden sm:inline"
            >
              Sort by:
            </span>
            <select
              value={sortBy}
              data-preview-static="Catalog sort dropdown selector"
              onChange={(e) => setSortBy(e.target.value)}
              className="w-[170px] rounded-2xl h-10 px-3 bg-background border border-border/80 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-primary/40"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="newest">New Arrivals</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-3 sticky top-24 rounded-3xl bg-card border border-border/70 p-6 shadow-2xs">
          {filterControls}
        </aside>

        {/* Right Product Grid */}
        <main className="lg:col-span-9 space-y-6">
          {/* Active filter pills & count */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
            <p data-preview-static="Catalog result count summary label">
              Showing{" "}
              <span className="font-semibold text-foreground">
                {filteredProducts.length}
              </span>{" "}
              of {rawProducts.length} styles
            </p>
            {activeFiltersCount > 0 && (
              <Button
                variant="ghost"
                size="sm"
                data-preview-static="Catalog clear all active filters button"
                onClick={resetFilters}
                className="text-xs text-primary hover:underline p-0 h-auto font-medium"
              >
                Clear all filters
              </Button>
            )}
          </div>

          {/* Grid Container with data-preview-list-path */}
          <div data-preview-list-path="products">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map(({ product, originalIndex }) => (
                  <ProductCard
                    key={originalIndex}
                    product={product}
                    index={originalIndex}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-3xl border border-dashed border-border/80 bg-card/60 p-12 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3
                  data-preview-static="Catalog empty search state title"
                  className="font-heading text-xl font-bold text-foreground"
                >
                  No matching shoes found
                </h3>
                <p
                  data-preview-static="Catalog empty search state description"
                  className="text-sm text-muted-foreground max-w-md mx-auto"
                >
                  Try widening your price range, clearing selected sizes or
                  categories, or checking for typos in your search.
                </p>
                <Button
                  onClick={resetFilters}
                  data-preview-static="Catalog empty search reset button"
                  className="rounded-2xl bg-primary text-primary-foreground font-medium px-6 h-10"
                >
                  Reset All Filters
                </Button>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
