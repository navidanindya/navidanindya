import assert from 'node:assert/strict'
import test from 'node:test'
import { webpPath } from '../utils/images.js'
import { canonicalPagePath, markdownPagePath } from '../utils/socialCards.js'
import { quoteViewTable } from '../utils/view-table.js'

test('page URLs preserve the query and fragment when adding a trailing slash', () => {
  assert.equal(canonicalPagePath('/notes/example?view=full#image'), '/notes/example/?view=full#image')
  assert.equal(markdownPagePath('/notes/example/'), '/_markdown/notes/example/index.md')
})

test('local PNGs map to WebP with their query and fragment intact', () => {
  assert.equal(webpPath('/notes/demo.png?v=2#figure'), '/notes/demo.webp?v=2#figure')
  assert.equal(webpPath('https://example.com/demo.png'), null)
  assert.equal(webpPath('//example.com/demo.png'), null)
})

test('D1 configuration requires a valid table identifier', () => {
  assert.equal(quoteViewTable('entry_views_preview'), '"entry_views_preview"')
  assert.throws(() => quoteViewTable('views.preview'), /valid table identifier/)
  assert.throws(() => quoteViewTable(''), /valid table identifier/)
})
