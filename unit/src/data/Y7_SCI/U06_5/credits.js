// Who made the photos of the 6.5 unit: the deck's own list, with a plain name for each.
import deck from '../../../../../classroom/content/y7-science/U06_5/images/CREDITS.json'
import earth from '../../../../../classroom/content/y7-science/U06_3/images/CREDITS.json'

const WHAT = { 'total-solar.jpg': 'The black Sun, photo', 'full-moon.jpg': 'The Moon, photo', 'earth-top.jpg': 'The Earth from above, picture', 'lunar-total.jpg': 'The red Moon, photo', 'earth-asia.jpg': 'The Earth over Asia, photo', 'ganh-da-dia.jpg': 'Gành Đá Đĩa, photo' }
export const CREDITS = [...deck, ...earth].filter((c) => WHAT[c.name]).map((c) => ({ what: WHAT[c.name], by: c.artist, licence: c.license, from: c.descUrl?.includes('commons.wikimedia') ? undefined : c.descUrl ? new URL(c.descUrl).hostname : undefined }))
