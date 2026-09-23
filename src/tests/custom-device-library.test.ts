import { describe, it, expect, beforeEach } from "vitest";
import { createLayoutStore } from "$lib/stores/layout.svelte";
import { createHistoryStore } from "$lib/stores/history.svelte";
import {
  addToCustomDeviceLibrary,
  findCustomLibraryDevice,
  getCustomDeviceLibrary,
  removeFromCustomDeviceLibrary,
  resetCustomDeviceLibrary,
} from "$lib/stores/custom-device-library.svelte";
import { createTestDeviceType, createTestDeviceTypeInput } from "./factories";

const KEY = "Rackula:custom-device-types";

describe("custom device library", () => {
  beforeEach(() => {
    localStorage.removeItem(KEY);
    resetCustomDeviceLibrary();
  });

  it("a custom device created in one layout can be placed in another", () => {
    const first = createLayoutStore(createHistoryStore());
    const second = createLayoutStore(createHistoryStore());
    const created = first.addDeviceType(
      createTestDeviceTypeInput({ name: "Shared Box", u_height: 2 }),
    );
    addToCustomDeviceLibrary(first.device_types);

    const rack = second.addRack("Rack", 42);
    expect(rack).not.toBeNull();
    expect(second.placeDevice(rack!.id, created.slug, 1)).toBe(true);
    expect(second.device_types.map((d) => d.slug)).toContain(created.slug);
  });

  it("editing a shared device type updates the shared copy", () => {
    const store = createLayoutStore(createHistoryStore());
    const created = store.addDeviceType(
      createTestDeviceTypeInput({ name: "Edit Me", u_height: 1 }),
    );
    addToCustomDeviceLibrary(store.device_types);

    store.updateDeviceType(created.slug, { u_height: 3 });

    expect(findCustomLibraryDevice(created.slug)?.u_height).toBe(3);
  });

  it("keeps the first copy when another layout has the same slug", () => {
    addToCustomDeviceLibrary([
      createTestDeviceType({ slug: "dup", u_height: 1 }),
    ]);
    addToCustomDeviceLibrary([
      createTestDeviceType({ slug: "dup", u_height: 4 }),
    ]);

    expect(findCustomLibraryDevice("dup")?.u_height).toBe(1);
  });

  it("persists across reloads and drops invalid stored entries", () => {
    addToCustomDeviceLibrary([createTestDeviceType({ slug: "kept" })]);
    const stored = JSON.parse(localStorage.getItem(KEY)!) as unknown[];
    localStorage.setItem(
      KEY,
      JSON.stringify([...stored, { slug: "broken", u_height: -1 }, 42]),
    );

    resetCustomDeviceLibrary();

    expect(getCustomDeviceLibrary().map((d) => d.slug)).toEqual(["kept"]);
  });

  it("tolerates malformed storage", () => {
    localStorage.setItem(KEY, "{not json");
    resetCustomDeviceLibrary();
    expect(getCustomDeviceLibrary()).toEqual([]);
  });

  it("removed devices are no longer offered", () => {
    addToCustomDeviceLibrary([createTestDeviceType({ slug: "gone" })]);
    removeFromCustomDeviceLibrary("gone");
    resetCustomDeviceLibrary();
    expect(findCustomLibraryDevice("gone")).toBeUndefined();
  });
});
