import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function withBasePath(value?: string | null) {
  const url = value?.trim() ?? "";
  if (!url || /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(url)) return url;
  const basePath = (process.env.NEXT_PUBLIC_SITE_BASE_PATH ?? "").replace(
    /\/$/,
    ""
  );
  const path = url.startsWith("/") ? url : `/${url}`;
  return `${basePath}${path}`;
}

export function pageRoute(pageKey: string) {
  switch (pageKey) {
    case "home":
      return "/";
    case "about_us":
      return "/about";
    default:
      return `/${pageKey}`;
  }
}
