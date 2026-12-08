import { readdir } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'
import { jpegPath, webpPath } from '../utils/images'

// Resolve media sizes once in the content data used by prerendering and hydration.
export const sizeContentImages = async (node, staticDir) => {
  if (node.tag === 'img') {
    const { src, width, height } = node.props
    if (width && height) { return { ...node, tag: 'site-image' } }
    const url = new URL(decodeURI(src), 'https://local.invalid')
    if (url.origin !== 'https://local.invalid' || !src.startsWith('/')) {
      throw new Error(`Specify width and height for the content image ${src}.`)
    }
    const image = await sharp(join(staticDir, decodeURI(url.pathname))).metadata()
    return { ...node, tag: 'site-image', props: { ...node.props, ...image.autoOrient } }
  }
  if (!node.children) { return node }
  return { ...node, children: await Promise.all(node.children.map(child => sizeContentImages(child, staticDir))) }
}

// Publish missing WebP and JPEG siblings without replacing existing assets.
export const generateImageVariants = async (directory) => {
  const entries = await readdir(directory, { withFileTypes: true })
  const paths = new Set(entries.map(entry => entry.name))
  for (const entry of entries) {
    const file = join(directory, entry.name)
    if (entry.isDirectory()) { await generateImageVariants(file) }
    if (!entry.isFile()) { continue }
    const path = '/' + entry.name
    const webp = webpPath(path)?.slice(1)
    if (!webp) { continue }
    const jpeg = jpegPath(path).slice(1)
    const source = sharp(file).autoOrient()
    if (!paths.has(webp)) {
      await source.clone().webp({ quality: 90 }).toFile(join(directory, webp))
      paths.add(webp)
    }
    if (!paths.has(jpeg)) {
      // JPEG has no alpha channel, so use the site's dark background underneath.
      await source.flatten({ background: '#18212f' }).jpeg({ quality: 88 }).toFile(join(directory, jpeg))
      paths.add(jpeg)
    }
  }
}
