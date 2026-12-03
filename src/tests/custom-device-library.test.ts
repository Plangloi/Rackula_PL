import { describe, it, expect, beforeEach } from "vitest";
import {
  getCustomLibraryDevices,
  removeFromCustomLibrary,
  resetCustomDeviceLibrary,
  saveToCustomLibrary,
  updateInCustomLibrary,
} from "$lib/stores/custom-device-library.svelte";
import {
  createTestDeviceType,
  createTestLayout,
  createTestLayoutStore,
} from "./factories";

const LIBRARY_KEY = "Rackula:customDevices";

describe("custom device library", () => {
  beforeEach(() => {
    localStorage.removeItem(LIBRARY_KEY);
    resetCustomDeviceLibrary();
  });

  it("a device created in one layout can be placed in another layout", () => {
    const first = createTestLayoutStore();
    const created = first.addDeviceType({
      name: "My Homelab NAS",
      u_height: 2,
      category: "storage",
      colour: "#336699",
    });
    saveToCustomLibrary(created);

    const second = createTestLayoutStore();
    const rack = second.addRack("Rack", 42);
    expect(second.device_types.some((d) => d.slug === created.slug)).toBe(
      false,
    );

    expect(second.placeDevice(rack!.id, created.slug, 1)).toBe(true);
    expect(second.device_types).toContainEqual(
      expect.objectContaining({ slug: created.slug, u_height: 2 }),
    );
  });

  it("keeps devices across a reload", () => {
    saveToCustomLibrary(createTestDeviceType("my-switch", 1));
    resetCustomDeviceLibrary();
    expect(getCustomLibraryDevices()).toContainEqual(
      expect.objectContaining({ slug: "my-switch" }),
    );
  });

  it("drops invalid stored entries and keeps valid ones", () => {
    localStorage.setItem(
      LIBRARY_KEY,
      JSON.stringify([
        { slug: "Not A Slug!", u_height: 1 },
        createTestDeviceType("good-device", 1),
      ]),
    );
    resetCustomDeviceLibrary();
    expect(getCustomLibraryDevices().map((d) => d.slug)).toEqual([
      "good-device",
    ]);
  });

  it("tolerates corrupt storage", () => {
    localStorage.setItem(LIBRARY_KEY, "{not json");
    resetCustomDeviceLibrary();
    expect(getCustomLibraryDevices()).toEqual([]);
  });

  it("does not store starter devices", () => {
    saveToCustomLibrary(createTestDeviceType("1u-server", 1));
    expect(getCustomLibraryDevices()).toEqual([]);
  });

  it("saving the same slug replaces the entry", () => {
    saveToCustomLibrary(createTestDeviceType("my-switch", 1));
    updateInCustomLibrary("my-switch", { u_height: 2 });
    expect(getCustomLibraryDevices()).toEqual([
      expect.objectContaining({ slug: "my-switch", u_height: 2 }),
    ]);
  });

  it("removing from the library keeps the copy a layout already has", () => {
    const device = createTestDeviceType("my-switch", 1);
    saveToCustomLibrary(device);
    const store = createTestLayoutStore();
    const rack = store.addRack("Rack", 42);
    store.placeDevice(rack!.id, device.slug, 1);

    removeFromCustomLibrary(device.slug);

    expect(store.device_types).toContainEqual(
      expect.objectContaining({ slug: "my-switch" }),
    );
  });

  it("custom devices in an opened layout become available in other layouts", () => {
    const first = createTestLayoutStore();
    first.loadLayout(
      createTestLayout({
        device_types: [createTestDeviceType("old-custom-nas", 2)],
      }),
    );

    const second = createTestLayoutStore();
    const rack = second.addRack("Rack", 42);
    expect(second.placeDevice(rack!.id, "old-custom-nas", 1)).toBe(true);
  });

  it("opening an older layout does not revert the library version", () => {
    saveToCustomLibrary(createTestDeviceType("my-switch", 2));
    const store = createTestLayoutStore();
    store.loadLayout(
      createTestLayout({
        device_types: [createTestDeviceType("my-switch", 1)],
      }),
    );
    expect(getCustomLibraryDevices()).toEqual([
      expect.objectContaining({ slug: "my-switch", u_height: 2 }),
    ]);
  });
});
