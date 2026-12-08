const localRaster = /^(\/(?!\/)[^?#]+)\.(?:jpe?g|png|webp)(?=[?#]|$)/i

// Replace the format on local raster URLs while retaining query strings and fragments.
const variantPath = (src, format) => localRaster.test(src) ? src.replace(localRaster, `$1.${format}`) : null

// Locate the preferred image served by the picture element.
export const webpPath = src => variantPath(src, 'webp')

// Locate the JPEG used by clients that cannot display WebP.
export const jpegPath = src => variantPath(src, 'jpg')

// Spotify lists covers widest first. Use the smallest one that fits a 96px square at 2x.
export const spotifyThumbnail = images => images.findLast(image => image.width >= 192) || images[0]
