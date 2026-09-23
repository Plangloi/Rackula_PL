/**
 * Sonnet Brand Pack
 * Pre-defined device types for rack enclosures for Mac hardware
 */

import type { DeviceType } from "$lib/types";
import { CATEGORY_COLOURS } from "$lib/types/constants";

export const sonnetDevices: DeviceType[] = [
  {
    slug: "mac-studio-rack",
    u_height: 3,
    manufacturer: "Sonnet",
    model: "Mac Studio Rack",
    rack_widths: [19],
    colour: CATEGORY_COLOURS["av-media"],
    category: "av-media",
  },
];
