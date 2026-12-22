/**
 * Nexyyra Events — hand-maintained image curation.
 *
 * Every Google Drive photo the site can show, keyed by its Drive file id (the
 * `<id>` in `https://lh3.googleusercontent.com/d/<id>=w1920`). Each entry says
 * what is IN the frame: `alt` is descriptive alt text and `caption` is a short
 * "What is in frame · Category" line used for tile titles and captions.
 *
 * Neither field ever names a client, a guest, a venue or a city, and neither
 * is ever a camera filename. `npm run media:sync` never writes here — the
 * media layer (src/lib/media/curation.ts) reads this file to replace the
 * filename-derived titles and alts the sync produces.
 *
 * Adding a photo: upload it to Drive, run `npm run media:sync`, copy the file
 * id from the new URL in `public/media-manifest.json`, then add an entry
 * describing only what is visible. Photos without an entry still work — they
 * fall back to a neutral description — they just stay generic.
 */

export interface CuratedImageNote {
  /** Descriptive alt text — what is visible, nothing about who or where. */
  alt: string;
  /** "What is in frame · Category" — feeds tile titles and visible captions. */
  caption: string;
}

export const DRIVE_CDN = "https://lh3.googleusercontent.com/d/";

/** Alt for any photo we cannot identify — still describes what the site shows. */
export const GENERIC_IMAGE_ALT =
  "Event décor, venue styling and stage production by Nexyyra Events";

export const IMAGE_CURATION: Record<string, CuratedImageNote> = {
  "1jolQvQLpHIKY9U8M4XjNt7hRgAPhGJ4y": {
    alt: "Guest in a lilac embroidered outfit before a gold-trimmed sofa and arched window in a chandelier-lit hall",
    caption: "Guest in lilac embroidery · Celebration",
  },
  "1Lre8QEM1XfO56HuhSAbtVTv8IMfISOI0": {
    alt: "Colourful fabric umbrella with garlands beside a red telephone-booth photo prop crowned with pastel flowers",
    caption: "Garlanded umbrella and photo props · Décor",
  },
  "1BdaCjf0Xk-Vvh43QOi-YhKe8ioHZy0Ai": {
    alt: "Man in a pale grey blazer adjusting his cuff before a blurred pink floral arch under warm lights",
    caption: "Guest before a pink floral arch · Celebration",
  },
  "1IBndYZaO7Blhz2OAMA1A3RlkIhxYVxnj": {
    alt: "Smiling guest in an embroidered rust-orange sharara before a pink floral arch and painted figurines",
    caption: "Guest in a rust sharara · Celebration",
  },
  "1lVUcnKgYd5oy6NbI8G-1hZeEHSIm4VAU": {
    alt: "Baby lifted above celebrating guests beneath a canopy of pink hanging blossom strands",
    caption: "Baby lifted beneath blossom strands · Celebration",
  },
  "1C7GenQpCkyJjkL2lo-BlnjAuMKSobSNp": {
    alt: "Guests in pink and mauve outfits dancing beneath pink blossom strands at a daytime celebration",
    caption: "Daytime dancing under blossom strands · Celebration",
  },
  "14olXTN-QcacQSSq1zELaNJlTODM-lxZR": {
    alt: "Two men in a black suit and a red blazer dancing on a chequered floor under blue stage haze",
    caption: "Dancing under blue stage haze · Reception",
  },
  "1k4I1GTnmk3-_t214ogS54Z12MqI4C5Bx": {
    alt: "Laughing guest in a red blazer seated in a cream banquet hall with a blurred arched window behind",
    caption: "Laughter in a cream banquet hall · Celebration",
  },
  "1D8_JM11YOZhdtQ_iyLylF0rW3zfIBNg5": {
    alt: "Performer in a dark tuxedo on a chequered stage before an LED wall of radiating blue light with sparklers",
    caption: "Performer before a radiating LED wall · Production",
  },
  "1qwBHFO4XSdHXCh1ZYQ_AF8MSHAwlpHJx": {
    alt: "Singer with a microphone performing before a large LED screen under stage lighting rigs",
    caption: "Singer before an LED screen · Production",
  },
  "1B2YSBTH_da2ETWf9xOVJ68lPx--TC_n3": {
    alt: "Guests in yellow kurtas inflating blue balloons before a pastel pink floral window backdrop",
    caption: "Balloons before a pastel floral window · Celebration",
  },
  "1c5nKDx-AEuP223fKQFSOe0j_-bzLUn1D": {
    alt: "Lilac shuttered window cut-out with pastel panes crowned by a pink and peach hydrangea arch",
    caption: "Lilac window cut-out with a hydrangea arch · Décor",
  },
  "13_DE-DhPwCcwbEqkxrg43QwIOKUbqlxU": {
    alt: "Men in cream kurtas and turbans dancing with raised arms as drummers play dhols outdoors",
    caption: "Dhol players and dancing guests · Celebration",
  },
  "1gwXQ4oHSU0CRUbhtY4n-EM1GFrhb1OQ5": {
    alt: "Couple holding hands on a chequered stage before an LED wall heart graphic framed by spark fountains",
    caption: "Couple on stage with spark fountains · Reception",
  },
  "15Q40rODdvH5deDWto01k3xADqdPpkzxN": {
    alt: "Two dancers on a chequered stage before a geometric purple and blue LED wall with crossing beams",
    caption: "Dancers before a geometric LED wall · Production",
  },
  "1kDdjV4TpcglIMteJOjBrAB2JOsALq3Mq": {
    alt: "Banquet stage set with purple LED panel walls, fairy-light curtains and moving-head lights under a chandelier",
    caption: "Stage set with LED panels and moving lights · Production",
  },
  "19QeXWtgUx4lZ011H80dLGgbi3V-kkuXs": {
    alt: "Rows of chairs in cream and gold patterned covers inside a marble banquet hall being set up",
    caption: "Rows of covered chairs in a marble hall · Venue",
  },
  "1SqaF7yzJN702yZJIeGWSIDcSj7wTvclY": {
    alt: "Ganesh idol within a pink rose floral arch flanked by white elephant statues in a pink-lit hall",
    caption: "Ganesh idol within a rose arch · Ceremony décor",
  },
  "1x2ZofgOiIejQyTr7xL6qtp8qnckzPLVt": {
    alt: "Guests in yellow and red outfits laughing around a man seated on the floor at a daytime celebration",
    caption: "Guests laughing at a daytime function · Celebration",
  },
  "1XYbv4-arup_WjLyF7fD3s7QgwSWWOi-2": {
    alt: "Smiling man holding pink balloons beside a pool edge, frame rotated sideways",
    caption: "Poolside portrait · Destination",
  },
  "11nnAr-0ypHWl-33dsaH0moueOGnyelT9": {
    alt: "Woman in a gold saree beneath a rainbow streamer canopy, frame rotated sideways",
    caption: "Rainbow streamer canopy · Décor",
  },
  "1kI5dyUe3ISc7EUbxSRTSiHE9vtpxUO4S": {
    alt: "Resort pool beneath a rainbow lantern canopy with a pastel floral backdrop and a flower-filled boat",
    caption: "Resort pool under a lantern canopy · Destination",
  },
  "1zZDjOmcrunL0OabHO-dPYLCH3xPZlLEy": {
    alt: "Pastel pink stage with floral-crowned window cut-outs, a red loveseat and banks of yellow and pink flowers",
    caption: "Pastel stage with floral window cut-outs · Reception",
  },
  "1cTbFJyaHuZm30OX4ioPvEEe58bSna77s": {
    alt: "Two arched illustrated photo-booth boards in bright pink and yellow against a wooden slat wall",
    caption: "Illustrated photo-booth boards · Décor",
  },
  "1FMEA0jCZXKEfSl7QRzbslrjYDW50Kn3i": {
    alt: "Sky-blue entrance gate with a coral layered arch and tall floral pillars opening onto a pastel geometric pathway",
    caption: "Sky-blue entrance gate with a coral arch · Entrance",
  },
  "1I0TH9jcxQFoXm0YzG4f4rFWaiTzlixW0": {
    alt: "Crossed hands with intricate bridal henna, including an initials motif on the palm, resting on teal fabric",
    caption: "Bridal henna on crossed hands · Detail",
  },
  "1Zo6GuTxQdRWp4MrgkMkAUwtG6o_Mhlbh": {
    alt: "Woman in a red embroidered lehenga standing before a white arched window with hanging florals",
    caption: "Red lehenga before an arched window · Celebration",
  },
  "1d0Jb2dsajZWuHiVv4YtB3GciOhwME5CA": {
    alt: "Man in a navy blazer leaning against a cream panelled wall",
    caption: "Navy blazer against a panelled wall · Celebration",
  },
  "1SGW0HH_6JgU_xpOMsyt3SL0R6MkB0URk": {
    alt: "Woman in a white embroidered gown standing before a pink floral arch on a marble floor",
    caption: "White gown before a pink floral arch · Celebration",
  },
  "1NlfcO9YcD7KCqQMnA1os0APUATuZA4B-": {
    alt: "Two women in orange and red embroidered outfits smiling before a pink floral arch",
    caption: "Guests before a pink floral arch · Celebration",
  },
  "1jp3Isbt0QXMRfMfoYlYskPUh8sXnLh_m": {
    alt: "Groom on a rearing decorated white horse beneath a blue canopy with pink hanging florals",
    caption: "Groom on a decorated white horse · Ceremony",
  },
  "1Wgb3A9TwWEfvw1S7pn241sQwH1CODEsq": {
    alt: "Laughing woman in a navy and silver lehenga dancing under warm ballroom lights",
    caption: "Dancing under warm ballroom lights · Celebration",
  },
  "16RpMQBuJ6B3Qk1eq2N_LU4juvQG9wpP8": {
    alt: "Two men in a black suit and a red jacket laughing in a cream-toned hall",
    caption: "Laughter in a cream hall · Celebration",
  },
  "19WR9ZGNa8lmSdMaQ94dFU2mqysVIjrxX": {
    alt: "Seated man in a red jacket smiling inside a bright cream banquet hall",
    caption: "Seated guest in a bright banquet hall · Celebration",
  },
  "1YpB0RlKWFSPUiie47muoTcB_93UpUwk1": {
    alt: "Woman in a black saree on a checkered stage before a glowing blue LED video wall",
    caption: "Black saree before a blue video wall · Production",
  },
  "13TF35eWflnClnh1Z_aNV-fkkMFMYt1YU": {
    alt: "Six men in matching cream kurtas and printed jackets lined up in a white banquet hall",
    caption: "Matching kurtas in a white banquet hall · Celebration",
  },
  "1akR7zJ8Lg01GWB8WtvWwO1Z9krIVXDxM": {
    alt: "Yellow vintage scooter prop beside a slatted wall covered in colourful pop-art posters",
    caption: "Vintage scooter and a pop-art poster wall · Décor",
  },
  "1nVjxfKzy1gAWPaviMZRfg9cAwEvv8fN1": {
    alt: "Pastel pink backdrop with painted shutters and a hot-pink daybed surrounded by marigolds",
    caption: "Hot-pink daybed amid marigolds · Décor",
  },
  "1BF7N2wiB4ddjOZEj_6VSiX_Ot9qRkjuT": {
    alt: "Women in lavender, grey and teal outfits dancing on a checkered floor in a white hall",
    caption: "Dancing on a chequered floor · Celebration",
  },
  "1VIAcBZrkLhzQwQoO1VDxYEv8MLOTrxsV": {
    alt: "Couple dancing on a hazy stage before a purple and blue kaleidoscopic LED wall",
    caption: "Hazy stage before a kaleidoscopic LED wall · Production",
  },
  "1XTyhxvPesVuTo6p5iWr3BFX9LrBC5C9W": {
    alt: "Performers on a stage between cold-spark fountains with a blue galaxy LED backdrop",
    caption: "Cold-spark fountains and a galaxy LED backdrop · Production",
  },
  "1Jao-9BpbzYW1q7yEBvgSvkgFNtFQgrOm": {
    alt: "White columned banquet hall exterior with its entrance dressed in pink florals",
    caption: "Columned hall entrance dressed in florals · Venue",
  },
  "1ULB06kE7vj6_riTJFUTT63dJhgg5jerY": {
    alt: "Grey tufted sofa in front of a mirrored panel framed by a pastel floral arch",
    caption: "Tufted sofa beneath a pastel floral arch · Lounge styling",
  },
  "10yDcl4wHuk6mMImwCaB6WPwMWmAoRfW5": {
    alt: "Entrance archway covered in pink roses and greenery opening into a marble foyer",
    caption: "Rose archway into a marble foyer · Entrance",
  },
  "1jnDexINl4RAHm5reI6PmJic9mEs-GBbi": {
    alt: "Henna-covered hands holding a stack of gold and jewelled bangles",
    caption: "Henna hands with jewelled bangles · Detail",
  },
  "1Bp-ufOZ5JN8W2c9TAuUd2DduiMUwNmRP": {
    alt: "Man in a pink sequined kurta and sunglasses dancing with his arm raised",
    caption: "Sequined kurta dancing · Celebration",
  },
  "1Puxtl0TgR_Ckj4cooCOzbxJ_-Wij8ZZR": {
    alt: "Women in colourful sarees beside a carnival game table under a rainbow tassel canopy",
    caption: "Carnival game under a tassel canopy · Celebration",
  },
  "1kkQ489KInK9cUILQqaMKSKfW1Ox_qzXp": {
    alt: "Hot-pink daybeds with floral bolsters in front of rows of gold chiavari chairs",
    caption: "Pink daybeds before gold chiavari chairs · Lounge styling",
  },
  "1cxcQICygS2bmhqZVXEDZvhQ4peicSuhB": {
    alt: "Pastel pink stage backdrop with painted shutters, floral arches and a red daybed",
    caption: "Pastel stage with painted shutters · Reception",
  },
  "1zeuLostJ9lEvQXgaYzTPOeuPsbbN3CSd": {
    alt: "Red scalloped archway walkway with hanging tassels and flower planters on a lawn",
    caption: "Red scalloped archway walkway · Entrance",
  },
  "147PGDAUEppxiw0JurWGNJvQnG12ru2Ax": {
    alt: "Two gold rings in open boxes on a turquoise tray beside a pink rose",
    caption: "Gold rings on a turquoise tray · Detail",
  },
  "1gPjYLh5nG39vdxbIp8g6ippQwAOsFiEP": {
    alt: "Three pairs of outstretched arms showing intricate mehndi designs",
    caption: "Outstretched arms with mehndi · Detail",
  },
  "1XX4ZFPFfM1Ag8H6bqFLcPxfFhZmBxy6_": {
    alt: "Man in embellished navy tuxedo standing before cream classical columns",
    caption: "Embellished tuxedo before classical columns · Celebration",
  },
  "1cV9LAUnE0wYIoXUiI9LzePnu9-aq-el5": {
    alt: "Man in black suit before a pink floral arch with glowing chandelier bokeh",
    caption: "Black suit before a floral arch and chandelier bokeh · Celebration",
  },
  "1nOmnEux005RG_eleiTI2VBO3MywfCgiF": {
    alt: "Group of five guests in formal wear posing in front of a pink floral arch",
    caption: "Group before a pink floral arch · Celebration",
  },
  "131RPh47oY4c9iflke0JALMHs_znZzrb1": {
    alt: "Outdoor ceremony stage with white arched panels, pink florals and deity idol under open sky",
    caption: "Open-air ceremony stage with white arches · Ceremony",
  },
  "1KQeemHAZE4FTuPr5CCmDplnxlTDIVSwJ": {
    alt: "Man in blue embroidered kurta and turban beneath a red speaker truss in daylight",
    caption: "Embroidered kurta beneath a speaker truss · Celebration",
  },
  "1fZhXmq8-0BqPxt6OdZw0VTBgqAAOE6gP": {
    alt: "Women dancing in a warm gold ballroom with sparkling ceiling lights",
    caption: "Dancing in a gold ballroom · Celebration",
  },
  "1xdKykEm6R_oJeS9PMa4Jq3Fg5iPKsRFK": {
    alt: "Performer in navy tuxedo on a haze-lit stage with blue beams and LED wall",
    caption: "Performer on a haze-lit stage · Production",
  },
  "12KS16q3XePrJAmq3DCsgwkvDmCP_tN8M": {
    alt: "Man in grey sherwani holding a toddler before a pastel floral arch",
    caption: "Father and toddler before a floral arch · Celebration",
  },
  "1i0f-0uwvJ9MmhqDhZ1_N60DznRunbMFk": {
    alt: "Man in red blazer in front of a pastel hydrangea flower wall",
    caption: "Red blazer before a hydrangea wall · Celebration",
  },
  "1_VCvemG8yQw53fQHCvfeTqOpfYtcqT26": {
    alt: "Wedding ritual with groom in ivory sherwani and bride in red beside a ceremonial fire",
    caption: "Ritual beside the ceremonial fire · Ceremony",
  },
  "1TXKFtw-TXFFXY2kXE2m5ooLKiuYycCaY": {
    alt: "Red lattice booth prop with pastel flowers against a slatted wall of printed panels",
    caption: "Red lattice booth with pastel flowers · Décor",
  },
  "1rghsSq1veekVcruy8n8ZdELlqf5VL2Ac": {
    alt: "Painted deity statue in a glass case, image rotated sideways",
    caption: "Deity statue in a glass case · Ceremony décor",
  },
  "10MM4vWWBP3BM-v5iA1I_7wNlK2Zs1esn": {
    alt: "Men in suits performing on a stage lit by a blue LED wall and moving lights",
    caption: "Suited performers before a blue LED wall · Production",
  },
  "1wK62jlGIj2YtnMCENMBr_omj-zmZPlWu": {
    alt: "Performers dancing on stage in front of a red LED wall with beam lights",
    caption: "Dancers before a red LED wall · Production",
  },
  "1A4y3g3k1tqUMGUSsVsxERWHQUYsXt9o-": {
    alt: "Dancers on a stage with cold-spark fountains and a blue LED grid wall",
    caption: "Dancers between cold-spark fountains · Production",
  },
  "1VpfNcwb3XG1-UMc4CkwV4gdlSZrTJpfe": {
    alt: "Outdoor stage with mirror-mosaic elephants, pink carpet steps and white floral arches",
    caption: "Mirror-mosaic elephants on an outdoor stage · Reception",
  },
  "1kfdbQXzMTtx5l4Cbd0NMcnHsSrNjb3-I": {
    alt: "Rows of floral-print sofas in an ivory ballroom with gold carpet and chandeliers",
    caption: "Floral sofas in an ivory ballroom · Venue",
  },
  "1WGAbmBmlDNt9ktQUZ6VJu9xMLWIz6Ghb": {
    alt: "Singer in pink with live band beside a white floral arch",
    caption: "Live band beside a white floral arch · Production",
  },
  "1HB7jXfFqtqIQmepN6DXbpUDHVdBtXw4t": {
    alt: "Guests in yellow and red outfits dancing at a daytime outdoor celebration",
    caption: "Daytime outdoor dancing · Celebration",
  },
  "1Z4EC3l425F-Bm6-uZTQ7EcIyMNv8HElK": {
    alt: "Smiling man in floral kurta holding pink balloons against a pastel backdrop",
    caption: "Pink balloons against a pastel backdrop · Celebration",
  },
  "14Q8S6tU76seiJLeD1SU2RkiiNUYT4SP7": {
    alt: "Pastel pink backdrop with shuttered window cut-outs and yellow flower sculptures by a pool",
    caption: "Yellow flower sculptures beside a pool · Décor",
  },
  "17DxJ-fiRjOAPYvrFS7fihCNj0MlCrnk2": {
    alt: "Sunflower arrangements and a giant yellow flower sculpture against pastel windows",
    caption: "Sunflower arrangements against pastel windows · Décor",
  },
  "1n3lfTSgS-952kOnOZVv8tTz0PPrTfRC2": {
    alt: "Hot-pink daybeds and rows of gold chiavari chairs on an outdoor terrace",
    caption: "Daybeds and chiavari chairs on a terrace · Lounge styling",
  },
  "1EEZdabeWrt_sl3wuhZn-VvdSMIx6VA8B": {
    alt: "Colourful entrance walkway with pink wavy arches, hanging tassels and floral urns",
    caption: "Walkway of pink wavy arches · Entrance",
  },
  "1lJbfeSwmJtcckYFyav_XCLban-GILGHX": {
    alt: "Ivory ballroom stage with white floral arches, chandeliers and a pink loveseat",
    caption: "Ivory ballroom stage with white floral arches · Reception",
  },
  "1KEqaLeJksvJosN1aOKzcS3PUPPwAP9n2": {
    alt: "White columned banquet hall entrance with a hanging crystal chandelier and pastel floral garland",
    caption: "Columned entrance with a crystal chandelier · Venue",
  },
  "1j0YyNmOmxaQgyf-PPidHeDt6HqSFKO9U": {
    alt: "Man in a maroon suit leaning against a cream pillar in a bright hall with floral décor behind",
    caption: "Maroon suit against a cream pillar · Celebration",
  },
  "11axnLN9spQalDPsRZ1rp-yi4aSBfCv1b": {
    alt: "Woman in a peach embroidered lehenga before a pink and white floral arch with painted puppet props",
    caption: "Peach lehenga before a floral arch · Celebration",
  },
  "19crBMzcuGs1rlilGEUVSz33OFlMFKVW6": {
    alt: "Groom in white sherwani amid turbaned guests and a drumming band party under a pink floral canopy",
    caption: "Groom amid a drumming band party · Ceremony",
  },
  "1FqNW42khgP5Up_G4ZozVFJJMMurM2efO": {
    alt: "Guests dancing in front of a groom on a white horse beneath a colourful umbrella and pink blossoms",
    caption: "Dancing before the groom's horse · Ceremony",
  },
  "15AHF2dZmKTu9eOeUMwHJxcGMfPtpdUgg": {
    alt: "Man in a dark suit on a chequered dance floor in a purple-lit chandeliered ballroom",
    caption: "Dance floor in a purple-lit ballroom · Reception",
  },
  "1UM3lZyQAgw0tiI98LvepPjPUTJVgLrQR": {
    alt: "Man in grey sherwani dancing with a young girl on a chequered stage before a pink and blue LED wall",
    caption: "Father and daughter dancing on stage · Reception",
  },
  "1o1IWmyv-yYZ0Z4QsHo61hWbK9TKYEULs": {
    alt: "Man in a navy suit dancing on a chequered stage before a blue LED wall with cold sparklers",
    caption: "Dancing before a blue LED wall with sparklers · Reception",
  },
  "16Eykph--U-ba7ipzamXX2JCoPf35qq2d": {
    alt: "Woman in a pale lilac lehenga seated on floral lounge sofas in a warm cream hall",
    caption: "Lilac lehenga on floral lounge sofas · Celebration",
  },
  "1rgTOZsvrHLbDIHDBCG5nwRPHoAFS_pFA": {
    alt: "Man in a yellow kurta holding blue balloons before a pastel pink backdrop with painted windows",
    caption: "Blue balloons before painted windows · Celebration",
  },
  "1aOjM7cEE5U8ZbLOntuAmRP99tqvL2X7v": {
    alt: "Pastel pink wall with coloured shuttered windows, floral arches and bright mixed flower arrangements",
    caption: "Pastel wall with shuttered windows and florals · Décor",
  },
  "1gf-QbXJ6DRKfEqt1oQVwJRn0MmUsem3s": {
    alt: "Men in white kurtas and turbans posing on a sunlit forecourt with a pink floral canopy behind",
    caption: "White kurtas on a sunlit forecourt · Celebration",
  },
  "1jpuXW6aP8fn-cQu1OO-ZEjnzpGqpeH7c": {
    alt: "Two dancers on a chequered stage before a purple and blue LED wall with cold-spark fountains",
    caption: "Two dancers before a purple LED wall · Production",
  },
  "1A9WrCcP4KvxWDstDHdypHn2sDvC0je_w": {
    alt: "Two dancers in lilac and red on a chequered stage before a blue LED wall with sparkler fountains",
    caption: "Dancers in lilac and red before an LED wall · Production",
  },
  "1wHacY8pfh5VniudcsZnXbsq4QwOy_1Mg": {
    alt: "Bride in pink embroidered lehenga and kundan jewellery smiling beside a groom in white sherwani",
    caption: "Bride and groom in pink and white · Celebration",
  },
  "111D7Zr1bnrXQRG16rGrLhIzaQw1YeVJ6": {
    alt: "Man in a black blazer with arms folded inside a cream ornate hall",
    caption: "Folded arms in an ornate hall · Celebration",
  },
  "1lT00v7aMGMqSg8_rr1ooLteStd366itK": {
    alt: "Rows of peach floral lounge sofas in a cream and gold banquet hall with chandeliers",
    caption: "Peach lounge sofas beneath chandeliers · Venue",
  },
  "1LVol5mo2COi0uTusmsMN8heF6G3y6sRE": {
    alt: "Guests dining from brass thalis on gilded tables and carved chairs in a white banquet hall",
    caption: "Dining from brass thalis · Catering",
  },
  "1GtY7ck6bcQEMTJsCR5C7xAWS7jSPomr9": {
    alt: "Couple in mint-green outfits seated in a flower-lined navy boat on a foam-covered pool in warm haze",
    caption: "Couple in a flower-lined boat on a pool · Destination",
  },
  "13k2vfjcw1gkE3_Oy-VzalisSoHi63pxi": {
    alt: "Group of women in bright silk sarees posing before round pop-art painted backdrops",
    caption: "Silk sarees before pop-art backdrops · Celebration",
  },
  "1pBkjJhGY7jIYlRJSM9LbPtOZbCHf4yx1": {
    alt: "Row of hot-pink quilted daybeds with floral bolsters and gold chiavari chairs outdoors",
    caption: "Quilted daybeds on an outdoor lawn · Lounge styling",
  },
  "1StkcCxM1dFUrm9It_QhylB0w4gDCSXL8": {
    alt: "Navy boat edged with red and white roses floating on a blue pool beside a floral stage",
    caption: "Rose-edged boat on a blue pool · Destination",
  },
  "12O55-1UOeO22Iav2uwv6f9sOVbTFAl0l": {
    alt: "Outdoor stage with white curved petal backdrop, pastel hydrangea clusters and a pink daybed",
    caption: "Petal backdrop with hydrangea clusters · Reception",
  },
  "1AVFFp6b52g44XQBKAfl6NOFJEgs376JF": {
    alt: "Open-air walkway of coral-pink wavy arches with hanging white beads and flower urns",
    caption: "Coral arches with hanging white beads · Entrance",
  },
  "19U-aj1LF3a0WFAyfavaGmVx8kAg45-X-": {
    alt: "Ivory draped reception stage with floral arch, chandeliers, white rose pillars and a coral loveseat",
    caption: "Draped reception stage with rose pillars · Reception",
  },
};

const DRIVE_ID_RE = /lh3\.googleusercontent\.com\/d\/([A-Za-z0-9_-]+)/;
const DRIVE_QUERY_RE = /drive\.google\.com\/[^?]*\?(?:.*&)?id=([A-Za-z0-9_-]+)/;

/** Pull the Drive file id out of a CDN or Drive URL. */
export function driveIdFromSrc(src: string | null | undefined): string | null {
  if (!src) return null;
  const match = DRIVE_ID_RE.exec(src) ?? DRIVE_QUERY_RE.exec(src);
  return match ? match[1] : null;
}

export function curationForId(id: string | null | undefined): CuratedImageNote | undefined {
  return id ? IMAGE_CURATION[id] : undefined;
}

export function curationForSrc(src: string | null | undefined): CuratedImageNote | undefined {
  return curationForId(driveIdFromSrc(src));
}

/** Alt text for any image src — curated when we know the photo, generic otherwise. */
export function altForSrc(src: string | null | undefined): string {
  return curationForSrc(src)?.alt ?? GENERIC_IMAGE_ALT;
}

/** Visible caption for any image src — "" when the photo is unknown. */
export function captionForSrc(src: string | null | undefined): string {
  return curationForSrc(src)?.caption ?? "";
}

/** The caption's "what is in frame" half — a short, honest tile title. */
export function imageTitleForSrc(src: string | null | undefined): string {
  const caption = captionForSrc(src);
  return caption ? caption.split(" · ")[0] : "";
}

/** The caption's category half — e.g. "Reception", "Décor", "Venue". */
export function imageCategoryForSrc(src: string | null | undefined): string {
  const caption = captionForSrc(src);
  const parts = caption.split(" · ");
  return parts.length > 1 ? parts[parts.length - 1] : "";
}
