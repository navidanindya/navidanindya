import assert from 'node:assert/strict'
import test from 'node:test'
import { jpegPath, spotifyThumbnail, webpPath } from '../utils/images.js'

test('JPEG originals get WebP sources and WebP images get JPEG fallbacks', () => {
  assert.equal(webpPath('/navid-anindya.jpg'), '/navid-anindya.webp')
  assert.equal(jpegPath('/notes/demo.webp?v=2#figure'), '/notes/demo.jpg?v=2#figure')
  assert.equal(jpegPath('/notes/demo.png'), '/notes/demo.jpg')
})

test('external and unsupported images keep their original URLs', () => {
  assert.equal(jpegPath('https://example.com/demo.webp'), null)
  assert.equal(jpegPath('/notes/demo.svg'), null)
})

test('Spotify covers use the smallest image sharp enough for a 96px row', () => {
  const images = [{ width: 640 }, { width: 300 }, { width: 64 }]
  assert.equal(spotifyThumbnail(images), images[1])
  assert.equal(spotifyThumbnail(images.slice(-1)), images[2])
  assert.equal(spotifyThumbnail([]), undefined)
})
