/**
 * Waves Brand Pack
 * Pre-defined device types for audio servers
 */

import type { DeviceType } from "$lib/types";
import { CATEGORY_COLOURS } from "$lib/types/constants";

export const wavesDevices: DeviceType[] = [
  {
    slug: "waves-server",
    u_height: 2,
    manufacturer: "Waves",
    model: "Waves Server",
    rack_widths: [19],
    colour: CATEGORY_COLOURS["av-media"],
    category: "av-media",
  },
];
