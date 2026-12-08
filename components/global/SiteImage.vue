<script>
import { jpegPath, webpPath } from '~/utils/images'

export default {
  functional: true,
  // Keep size, styling and accessible text on the fallback image.
  render (h, { data }) {
    const attrs = { decoding: 'async', ...data.attrs }
    const webp = webpPath(attrs.src)
    // Dev serves the original file unless the source explicitly names a WebP.
    if (!webp || (process.env.NODE_ENV !== 'production' && webp !== attrs.src)) {
      return h('img', { ...data, attrs })
    }
    return h('picture', { key: data.key, staticClass: 'contents' }, [
      // Keep source selection from creating a zero-width flex item and an extra gap.
      h('source', { staticClass: 'hidden', attrs: { type: 'image/webp', srcset: webp } }),
      h('img', { ...data, attrs: { ...attrs, src: jpegPath(attrs.src) } })
    ])
  }
}
</script>
