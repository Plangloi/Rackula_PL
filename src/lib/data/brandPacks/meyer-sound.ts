/**
 * Meyer Sound Brand Pack
 * Pre-defined device types for loudspeaker processing and power
 */

import type { DeviceType } from "$lib/types";
import { CATEGORY_COLOURS } from "$lib/types/constants";

export const meyerSoundDevices: DeviceType[] = [
  {
    slug: "galaxy-8-16",
    u_height: 2,
    manufacturer: "Meyer Sound",
    model: "Galaxy 8/16",
    rack_widths: [19],
    colour: CATEGORY_COLOURS["av-media"],
    category: "av-media",
  },
  {
    slug: "mps-488x",
    u_height: 1,
    manufacturer: "Meyer Sound",
    model: "MPS-488X",
    rack_widths: [19],
    colour: CATEGORY_COLOURS["power"],
    category: "power",
    notes: "Front-fills",
  },
];
