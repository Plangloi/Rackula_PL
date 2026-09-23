/**
 * Luminex Brand Pack
 * Pre-defined device types for AV network switches
 */

import type { DeviceType } from "$lib/types";
import { CATEGORY_COLOURS } from "$lib/types/constants";

export const luminexDevices: DeviceType[] = [
  {
    slug: "luminex-30i",
    u_height: 1,
    manufacturer: "Luminex",
    model: "Luminex 30i",
    rack_widths: [19],
    colour: CATEGORY_COLOURS["network"],
    category: "network",
  },
];
