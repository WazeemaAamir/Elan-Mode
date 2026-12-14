/**
 * Every photo on the site. To set one:
 * 1. Open the photo on unsplash.com.
 * 2. Right-click the image and choose "Copy image address".
 * 3. Paste it between the quotes below.
 *
 * Leave an entry as "" to show the ÉLAN MODE fallback panel.
 * Addresses start with https://images.unsplash.com/photo-
 */
export const photos = {
  hero: "",
  campaign: "",
  about: ["", ""],

  collections: {
    dresses: "",
    outerwear: "",
    accessories: "",
  },

  products: {
    "lumiere-silk-slip-dress": ["", ""],
    "orla-wool-midi-dress": ["", ""],
    "vesper-linen-shift-dress": ["", ""],
    "marlow-cashmere-crewneck": ["", ""],
    "ines-silk-blouse": ["", ""],
    "atelier-ribbed-tank": ["", ""],
    "halden-tailored-trousers": ["", ""],
    "sable-wide-leg-trousers": ["", ""],
    "aurel-wool-coat": ["", ""],
    "noir-double-breasted-trench": ["", ""],
    "hollis-leather-belt": ["", ""],
    "calder-leather-gloves": ["", ""],
  } as Record<string, string[]>,
};