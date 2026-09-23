/**
 * Sennheiser Brand Pack
 * Pre-defined device types for wireless receivers and RF distribution
 */

import type { DeviceType } from "$lib/types";
import { CATEGORY_COLOURS } from "$lib/types/constants";

export const sennheiserDevices: DeviceType[] = [
  {
    slug: "em6000",
    u_height: 1,
    manufacturer: "Sennheiser",
    model: "EM6000",
    rack_widths: [19],
    colour: CATEGORY_COLOURS["av-media"],
    category: "av-media",
  },
  {
    slug: "antenna-splitter",
    u_height: 1,
    manufacturer: "Sennheiser",
    model: "Antenna Splitter",
    rack_widths: [19],
    colour: CATEGORY_COLOURS["av-media"],
    category: "av-media",
  },
];
