/**
 * Custom device library: custom device types the user created, kept in this
 * browser so they appear in the palette of every layout.
 *
 * Layouts stay self-contained: placing a library device copies its type into
 * that layout's device_types (the placement auto-import path). Editing or
 * removing a library entry never changes layouts that already hold a copy.
 *
 * The stored value is untrusted: each entry is validated with DeviceTypeSchema
 * on load and invalid entries are dropped.
 */
import type { DeviceType } from "$lib/types";
import { DeviceTypeSchema } from "$lib/schemas";
import { safeGetItem, safeSetItem } from "$lib/utils/safe-storage";
import { getStarterSlugs } from "$lib/data/starterLibrary";
import { getBrandSlugs } from "$lib/data/brandPacks";

const LIBRARY_KEY = "Rackula:customDevices";

function loadFromStorage(): DeviceType[] {
  const raw = safeGetItem(LIBRARY_KEY);
  if (raw === null) return [];
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return [];
  }
  if (!Array.isArray(parsed)) return [];
  const result: DeviceType[] = [];
  for (const entry of parsed) {
    const check = DeviceTypeSchema.safeParse(entry);
    if (check.success && !result.some((d) => d.slug === check.data.slug)) {
      result.push(check.data as DeviceType);
    }
  }
  return result;
}

let devices = $state<DeviceType[]>(loadFromStorage());

function persist(): void {
  safeSetItem(LIBRARY_KEY, JSON.stringify(devices));
}

/** All custom device types in the library. */
export function getCustomLibraryDevices(): DeviceType[] {
  return devices;
}

/** Find a library device type by slug. */
export function findCustomLibraryDevice(slug: string): DeviceType | undefined {
  return devices.find((d) => d.slug === slug);
}

/**
 * Add a device type, or replace the entry with the same slug. Starter and
 * brand slugs are built in everywhere already, so they are not stored.
 */
export function saveToCustomLibrary(deviceType: DeviceType): void {
  if (
    getStarterSlugs().has(deviceType.slug) ||
    getBrandSlugs().has(deviceType.slug)
  ) {
    return;
  }
  const copy = $state.snapshot(deviceType) as DeviceType;
  const index = devices.findIndex((d) => d.slug === copy.slug);
  devices =
    index === -1
      ? [...devices, copy]
      : devices.map((d, i) => (i === index ? copy : d));
  persist();
}

/**
 * Add the custom types from a loaded layout that the library does not have
 * yet. Entries already in the library are left as they are, so opening an
 * older layout never reverts a newer library version.
 */
export function addMissingToCustomLibrary(deviceTypes: DeviceType[]): void {
  const starterSlugs = getStarterSlugs();
  const brandSlugs = getBrandSlugs();
  const added: DeviceType[] = [];
  for (const deviceType of deviceTypes) {
    const slug = deviceType.slug;
    if (
      starterSlugs.has(slug) ||
      brandSlugs.has(slug) ||
      devices.some((d) => d.slug === slug) ||
      added.some((d) => d.slug === slug)
    ) {
      continue;
    }
    added.push($state.snapshot(deviceType) as DeviceType);
  }
  if (added.length === 0) return;
  devices = [...devices, ...added];
  persist();
}

/** Apply updates to a library entry, if the slug is in the library. */
export function updateInCustomLibrary(
  slug: string,
  updates: Partial<DeviceType>,
): void {
  const existing = findCustomLibraryDevice(slug);
  if (!existing) return;
  saveToCustomLibrary({ ...existing, ...updates, slug });
}

/** Remove a device type from the library. Layouts keep their own copies. */
export function removeFromCustomLibrary(slug: string): void {
  if (!devices.some((d) => d.slug === slug)) return;
  devices = devices.filter((d) => d.slug !== slug);
  persist();
}

/** Reset the store from storage (for tests). */
export function resetCustomDeviceLibrary(): void {
  devices = loadFromStorage();
}
