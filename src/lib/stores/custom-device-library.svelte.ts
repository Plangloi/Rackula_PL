/**
 * Custom device library: user-created device types shared across every layout.
 *
 * Each layout still owns its device_types (the file format is unchanged). This
 * store is a browser-wide catalogue of custom types so a device created in one
 * layout is offered in the palette of every other layout. Placing one copies
 * the type into that layout through the normal auto-import path.
 *
 * Persisted via safe-storage. The stored value is untrusted: each entry is
 * validated against DeviceTypeSchema and invalid entries are dropped.
 */
import type { DeviceType } from "$lib/types";
import { DeviceTypeSchema } from "$lib/schemas";
import { safeGetItem, safeSetItem } from "$lib/utils/safe-storage";

const LIBRARY_KEY = "Rackula:custom-device-types";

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
    if (!check.success) continue;
    if (result.some((dt) => dt.slug === check.data.slug)) continue;
    result.push(check.data as DeviceType);
  }
  return result;
}

let library = $state<DeviceType[]>(loadFromStorage());

function persist(): void {
  safeSetItem(LIBRARY_KEY, JSON.stringify(library));
}

function plain(deviceType: DeviceType): DeviceType {
  return JSON.parse(JSON.stringify(deviceType)) as DeviceType;
}

/** All shared custom device types. */
export function getCustomDeviceLibrary(): DeviceType[] {
  return library;
}

/** Find a shared custom device type by slug. */
export function findCustomLibraryDevice(slug: string): DeviceType | undefined {
  return library.find((dt) => dt.slug === slug);
}

/** Add types whose slug is not in the library yet. Existing entries are kept. */
export function addToCustomDeviceLibrary(deviceTypes: DeviceType[]): void {
  const added = deviceTypes.filter(
    (dt) => !library.some((existing) => existing.slug === dt.slug),
  );
  if (added.length === 0) return;
  library = [...library, ...added.map(plain)];
  persist();
}

/** Replace a library entry with a newer version. No-op if it is not shared. */
export function updateInCustomDeviceLibrary(deviceType: DeviceType): void {
  const index = library.findIndex((dt) => dt.slug === deviceType.slug);
  if (index === -1) return;
  library = library.map((dt, i) => (i === index ? plain(deviceType) : dt));
  persist();
}

/** Remove a type from the shared library. Layouts keep their own copies. */
export function removeFromCustomDeviceLibrary(slug: string): void {
  if (!library.some((dt) => dt.slug === slug)) return;
  library = library.filter((dt) => dt.slug !== slug);
  persist();
}

/** Reload from storage. For tests. */
export function resetCustomDeviceLibrary(): void {
  library = loadFromStorage();
}
