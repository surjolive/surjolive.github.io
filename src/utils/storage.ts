const storagePrefix = 'kbc:';
let localProductImageCache: Record<string, string> | null = null;

export type StoreAnalyticsEvent = {
  type: 'page_view' | 'product_view' | 'search' | 'add_to_cart' | 'wishlist_add';
  path: string;
  productId?: string;
  at: string;
};

export function readLocal<T>(key: string, fallback: T): T {
  try {
    const value = window.localStorage.getItem(`${storagePrefix}${key}`);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function writeLocal<T>(key: string, value: T): boolean {
  try {
    window.localStorage.setItem(`${storagePrefix}${key}`, JSON.stringify(value));
    if (key === "draft:product-images") {
      localProductImageCache = value as Record<string, string>;
    }
    return true;
  } catch {
    // Storage can be unavailable in private browsing or when quota is exhausted.
    return false;
  }
}

export function resolveLocalImage(src: string): string {
  if (!src.startsWith("/assets/products/")) return src;
  localProductImageCache ??= readLocal<Record<string, string>>("draft:product-images", {});
  return localProductImageCache[src] ?? src;
}

export function trackStoreEvent(
  type: StoreAnalyticsEvent['type'],
  path: string,
  productId?: string,
): void {
  const events = readLocal<StoreAnalyticsEvent[]>('shop:analytics', []);
  events.push({ type, path, productId, at: new Date().toISOString() });
  writeLocal('shop:analytics', events.slice(-5000));
}

export function downloadJson(filename: string, value: unknown): void {
  const blob = new Blob([JSON.stringify(value, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
