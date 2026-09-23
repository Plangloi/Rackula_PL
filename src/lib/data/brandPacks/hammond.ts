/**
 * Hammond Manufacturing Brand Pack
 * Pre-defined device types for rack power bars
 */

import type { DeviceType } from "$lib/types";
import { CATEGORY_COLOURS } from "$lib/types/constants";

export const hammondDevices: DeviceType[] = [
  {
    slug: "1583h8e1bk",
    u_height: 1,
    manufacturer: "Hammond Manufacturing",
    model: "1583H8E1BK",
    rack_widths: [19],
    colour: CATEGORY_COLOURS["power"],
    category: "power",
    notes: "Power Bar",
  },
];
