/**
 * Wisycom Brand Pack
 * Pre-defined device types for in-ear monitor transmitters and RF combiners
 */

import type { DeviceType } from "$lib/types";
import { CATEGORY_COLOURS } from "$lib/types/constants";

export const wisycomDevices: DeviceType[] = [
  {
    slug: "wisycom-iem",
    u_height: 1,
    manufacturer: "Wisycom",
    model: "Wisycom-IEM",
    rack_widths: [19],
    colour: CATEGORY_COLOURS["av-media"],
    category: "av-media",
    notes: "MTK982-US",
  },
  {
    slug: "wideband-combiner",
    u_height: 1,
    manufacturer: "Wisycom",
    model: "Wideband Combiner",
    rack_widths: [19],
    colour: CATEGORY_COLOURS["av-media"],
    category: "av-media",
    notes: "CSI16T/W",
  },
];
