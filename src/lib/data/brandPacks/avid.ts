/**
 * Avid Brand Pack
 * Pre-defined device types for live sound engines and stage racks
 */

import type { DeviceType } from "$lib/types";
import { CATEGORY_COLOURS } from "$lib/types/constants";

export const avidDevices: DeviceType[] = [
  {
    slug: "e6l-192",
    u_height: 5,
    manufacturer: "Avid",
    model: "E6L-192",
    rack_widths: [19],
    colour: CATEGORY_COLOURS["av-media"],
    category: "av-media",
  },
  {
    slug: "satge-32",
    u_height: 5,
    manufacturer: "Avid",
    model: "Stage 32",
    rack_widths: [19],
    colour: CATEGORY_COLOURS["av-media"],
    category: "av-media",
  },
  {
    slug: "stage-rack-48",
    u_height: 8,
    manufacturer: "Avid",
    model: "Stage Rack 48",
    rack_widths: [19],
    colour: CATEGORY_COLOURS["av-media"],
    category: "av-media",
    notes: "Avid Stage Rack",
  },
];
