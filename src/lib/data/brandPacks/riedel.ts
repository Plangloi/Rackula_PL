/**
 * Riedel Brand Pack
 * Pre-defined device types for intercom frames and panels
 */

import type { DeviceType } from "$lib/types";
import { CATEGORY_COLOURS } from "$lib/types/constants";

export const riedelDevices: DeviceType[] = [
  {
    slug: "riedel-artist-1024",
    u_height: 2,
    manufacturer: "Riedel",
    model: "Artist-1024",
    rack_widths: [19],
    colour: CATEGORY_COLOURS["av-media"],
    category: "av-media",
    notes:
      "Intercom frame, holds up to 10x UIC universal interface cards. Populate with UIC-128-II card(s) (not separately rack-mounted).",
  },
  {
    slug: "riedel-rsp-2318",
    u_height: 1,
    manufacturer: "Riedel",
    model: "RSP-2318",
    rack_widths: [19],
    colour: CATEGORY_COLOURS["av-media"],
    category: "av-media",
    notes:
      "SmartPanel, 18 keys, rackmount 1RU. RSP-2318-APP-PRO intercom application license required (software, not a device).",
  },
];
