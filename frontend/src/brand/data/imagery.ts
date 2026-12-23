import { GENERATED_BRAND_IMAGES } from "./brand-images.generated";

export const BRAND_BLUR =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAUH/8QAIhAAAgEDBQEAAAAAAAAAAAAAAQIDAAQRBQYhEjFBUf/EABUBAQEAAAAAAAAAAAAAAAAAAAME/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AzmitzJqcpJTyFslZ0k+or6VYYqSlJTyFslZ0k+or6VYY//Z";

/** Live image map — auto-generated from public/images via npm run media:sync */
export const BRAND_IMAGES = GENERATED_BRAND_IMAGES;

export const BRAND_FALLBACK = GENERATED_BRAND_IMAGES.hero.poster;

type GeneratedImageGroup = string | readonly string[] | Readonly<Record<string, string>>;

/** Every URL in the generated map, flattened once at module load (hero object included). */
const ALL_BRAND_IMAGE_URLS: readonly string[] = (
  Object.values(GENERATED_BRAND_IMAGES) as GeneratedImageGroup[]
).flatMap((group): string[] =>
  typeof group === "string" ? [group] : Array.isArray(group) ? [...group] : Object.values(group)
);

/** Resolve a brand image by its stable Drive id; falls back when the id leaves the library. */
export function brandImageById(id: string, fallback: string): string {
  return ALL_BRAND_IMAGE_URLS.find((url) => url.includes(id)) ?? fallback;
}

/**
 * What is in each photo, keyed by Google Drive file id (the `<id>` in
 * `https://lh3.googleusercontent.com/d/<id>=w1920`). Every BRAND_IMAGES photo
 * has an entry. `alt` describes the frame; `caption` is "What is in frame ·
 * Category". Neither ever names a client, guest, venue or city.
 */
export const BRAND_IMAGE_NOTES: Record<string, { alt: string; caption: string }> = {
  "11nnAr-0ypHWl-33dsaH0moueOGnyelT9": {
    alt: "Woman in a gold saree beneath a rainbow streamer canopy, frame rotated sideways",
    caption: "Rainbow streamer canopy · Celebration",
  },
  "131RPh47oY4c9iflke0JALMHs_znZzrb1": {
    alt: "Outdoor ceremony stage with white arched panels, pink florals and a deity idol under open sky",
    caption: "Open-air ceremony stage with white arches · Ceremony",
  },
  "13_DE-DhPwCcwbEqkxrg43QwIOKUbqlxU": {
    alt: "Men in cream kurtas and turbans dancing with raised arms as drummers play dhols outdoors",
    caption: "Dhol players and dancing guests · Celebration",
  },
  "13k2vfjcw1gkE3_Oy-VzalisSoHi63pxi": {
    alt: "Group of women in bright silk sarees posing before round pop-art painted backdrops",
    caption: "Silk sarees before pop-art backdrops · Celebration",
  },
  "14olXTN-QcacQSSq1zELaNJlTODM-lxZR": {
    alt: "Two men in a black suit and a red blazer dancing on a chequered floor under blue stage haze",
    caption: "Dancing under blue stage haze · Reception",
  },
  "16RpMQBuJ6B3Qk1eq2N_LU4juvQG9wpP8": {
    alt: "Two men in a black suit and a red jacket laughing in a cream-toned hall",
    caption: "Laughter in a cream hall · Celebration",
  },
  "19U-aj1LF3a0WFAyfavaGmVx8kAg45-X-": {
    alt: "Ivory draped reception stage with a floral arch, chandeliers, white rose pillars and a coral loveseat",
    caption: "Draped reception stage with rose pillars · Reception",
  },
  "19crBMzcuGs1rlilGEUVSz33OFlMFKVW6": {
    alt: "Groom in a white sherwani amid turbaned guests and a drumming band beneath a pink floral canopy",
    caption: "Groom amid a drumming band party · Ceremony",
  },
  "1AVFFp6b52g44XQBKAfl6NOFJEgs376JF": {
    alt: "Open-air walkway of coral-pink wavy arches with hanging white beads and flower urns",
    caption: "Coral arches with hanging white beads · Décor",
  },
  "1B2YSBTH_da2ETWf9xOVJ68lPx--TC_n3": {
    alt: "Guests in yellow kurtas inflating blue balloons before a pastel pink floral window backdrop",
    caption: "Balloons before a pastel floral window · Celebration",
  },
  "1C7GenQpCkyJjkL2lo-BlnjAuMKSobSNp": {
    alt: "Guests in pink and mauve outfits dancing beneath pink blossom strands at a daytime celebration",
    caption: "Daytime dancing under blossom strands · Celebration",
  },
  "1EEZdabeWrt_sl3wuhZn-VvdSMIx6VA8B": {
    alt: "Colourful entrance walkway with pink wavy arches, hanging tassels and floral urns",
    caption: "Walkway of pink wavy arches · Décor",
  },
  "1FMEA0jCZXKEfSl7QRzbslrjYDW50Kn3i": {
    alt: "Sky-blue entrance gate with a coral layered arch and tall floral pillars opening onto a pastel geometric pathway",
    caption: "Sky-blue entrance gate with a coral arch · Décor",
  },
  "1FqNW42khgP5Up_G4ZozVFJJMMurM2efO": {
    alt: "Guests dancing in front of a groom on a white horse beneath a colourful umbrella and pink blossoms",
    caption: "Dancing before the groom's horse · Ceremony",
  },
  "1HB7jXfFqtqIQmepN6DXbpUDHVdBtXw4t": {
    alt: "Guests in yellow and red outfits dancing at a daytime outdoor celebration",
    caption: "Daytime outdoor dancing · Celebration",
  },
  "1KEqaLeJksvJosN1aOKzcS3PUPPwAP9n2": {
    alt: "White columned banquet hall entrance with a hanging crystal chandelier and a pastel floral garland",
    caption: "Columned entrance with a crystal chandelier · Venue",
  },
  "1KQeemHAZE4FTuPr5CCmDplnxlTDIVSwJ": {
    alt: "Man in a blue embroidered kurta and turban beneath a red speaker truss in daylight",
    caption: "Embroidered kurta beneath a speaker truss · Celebration",
  },
  "1Lre8QEM1XfO56HuhSAbtVTv8IMfISOI0": {
    alt: "Colourful fabric umbrella with garlands beside a red telephone-booth photo prop crowned with pastel flowers",
    caption: "Garlanded umbrella and photo props · Décor",
  },
  "1Puxtl0TgR_Ckj4cooCOzbxJ_-Wij8ZZR": {
    alt: "Women in colourful sarees beside a carnival game table under a rainbow tassel canopy",
    caption: "Carnival game under a tassel canopy · Celebration",
  },
  "1TXKFtw-TXFFXY2kXE2m5ooLKiuYycCaY": {
    alt: "Red lattice booth prop with pastel flowers against a slatted wall of printed panels",
    caption: "Red lattice booth with pastel flowers · Décor",
  },
  "1UM3lZyQAgw0tiI98LvepPjPUTJVgLrQR": {
    alt: "Man in a grey sherwani dancing with a young girl on a chequered stage before a pink and blue LED wall",
    caption: "Dancing with a young guest on stage · Reception",
  },
  "1WGAbmBmlDNt9ktQUZ6VJu9xMLWIz6Ghb": {
    alt: "Singer in pink performing with a live band beside a white floral arch",
    caption: "Live band beside a white floral arch · Production",
  },
  "1XYbv4-arup_WjLyF7fD3s7QgwSWWOi-2": {
    alt: "Smiling man holding pink balloons beside a pool edge, frame rotated sideways",
    caption: "Poolside portrait · Celebration",
  },
  "1Z4EC3l425F-Bm6-uZTQ7EcIyMNv8HElK": {
    alt: "Smiling man in a floral kurta holding pink balloons against a pastel backdrop",
    caption: "Pink balloons against a pastel backdrop · Celebration",
  },
  "1aOjM7cEE5U8ZbLOntuAmRP99tqvL2X7v": {
    alt: "Pastel pink wall with coloured shuttered windows, floral arches and bright mixed flower arrangements",
    caption: "Pastel wall with shuttered windows and florals · Décor",
  },
  "1akR7zJ8Lg01GWB8WtvWwO1Z9krIVXDxM": {
    alt: "Yellow vintage scooter prop beside a slatted wall covered in colourful pop-art posters",
    caption: "Vintage scooter and a pop-art poster wall · Décor",
  },
  "1c5nKDx-AEuP223fKQFSOe0j_-bzLUn1D": {
    alt: "Lilac shuttered window cut-out with pastel panes crowned by a pink and peach hydrangea arch",
    caption: "Lilac window cut-out with a hydrangea arch · Décor",
  },
  "1fZhXmq8-0BqPxt6OdZw0VTBgqAAOE6gP": {
    alt: "Women dancing in a warm gold ballroom with sparkling ceiling lights",
    caption: "Dancing in a gold ballroom · Celebration",
  },
  "1gPjYLh5nG39vdxbIp8g6ippQwAOsFiEP": {
    alt: "Three pairs of outstretched arms showing intricate mehndi designs",
    caption: "Outstretched arms with mehndi · Detail",
  },
  "1gf-QbXJ6DRKfEqt1oQVwJRn0MmUsem3s": {
    alt: "Men in white kurtas and turbans posing on a sunlit forecourt with a pink floral canopy behind",
    caption: "White kurtas on a sunlit forecourt · Celebration",
  },
  "1jp3Isbt0QXMRfMfoYlYskPUh8sXnLh_m": {
    alt: "Groom on a rearing, decorated white horse beneath a blue canopy with pink hanging florals",
    caption: "Groom on a decorated white horse · Ceremony",
  },
  "1k4I1GTnmk3-_t214ogS54Z12MqI4C5Bx": {
    alt: "Laughing guest in a red blazer seated in a cream banquet hall with an arched window behind",
    caption: "Laughter in a cream banquet hall · Celebration",
  },
  "1lJbfeSwmJtcckYFyav_XCLban-GILGHX": {
    alt: "Ivory ballroom stage with white floral arches, chandeliers and a pink loveseat",
    caption: "Ivory ballroom stage with floral arches · Reception",
  },
  "1lVUcnKgYd5oy6NbI8G-1hZeEHSIm4VAU": {
    alt: "Baby lifted above celebrating guests beneath a canopy of pink hanging blossom strands",
    caption: "Baby lifted beneath blossom strands · Celebration",
  },
  "1nVjxfKzy1gAWPaviMZRfg9cAwEvv8fN1": {
    alt: "Pastel pink backdrop with painted shutters and a hot-pink daybed surrounded by marigolds",
    caption: "Hot-pink daybed amid marigolds · Décor",
  },
  "1rgTOZsvrHLbDIHDBCG5nwRPHoAFS_pFA": {
    alt: "Man in a yellow kurta holding blue balloons before a pastel pink backdrop with painted windows",
    caption: "Blue balloons before painted windows · Celebration",
  },
  "1rghsSq1veekVcruy8n8ZdELlqf5VL2Ac": {
    alt: "Painted deity statue in a glass case",
    caption: "Deity statue in a glass case · Detail",
  },
  "1xdKykEm6R_oJeS9PMa4Jq3Fg5iPKsRFK": {
    alt: "Performer in a navy tuxedo on a haze-lit stage with blue beams and an LED wall",
    caption: "Performer on a haze-lit stage · Production",
  },
  "1zeuLostJ9lEvQXgaYzTPOeuPsbbN3CSd": {
    alt: "Red scalloped archway walkway with hanging tassels and flower planters on a lawn",
    caption: "Red scalloped archway walkway · Décor",
  },
};

/** Used when a photo has no entry above — describes the subject, claims nothing. */
export const GENERIC_IMAGE_ALT = "Event décor, styling and stage production";

const DRIVE_ID_RE = /lh3\.googleusercontent\.com\/d\/([A-Za-z0-9_-]+)/;

/** Drive file id for a BRAND_IMAGES src, or null for any other src. */
export function imageId(src: string | null | undefined): string | null {
  if (!src) return null;
  const match = DRIVE_ID_RE.exec(src);
  return match ? match[1] : null;
}

/** Descriptive alt for any BRAND_IMAGES src — `alt={imageAlt(src)}`. Generic when the photo is unknown. */
export function imageAlt(src: string | null | undefined): string {
  const id = imageId(src);
  return (id && BRAND_IMAGE_NOTES[id]?.alt) || GENERIC_IMAGE_ALT;
}

/** "What is in frame · Category" caption for any BRAND_IMAGES src, or "" when the photo is unknown. */
export function imageCaption(src: string | null | undefined): string {
  const id = imageId(src);
  return (id && BRAND_IMAGE_NOTES[id]?.caption) || "";
}
