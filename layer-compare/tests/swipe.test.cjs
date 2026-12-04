require('./load.cjs')
const { test } = require('node:test')
const assert = require('node:assert/strict')

// Just enough DOM for createSwipe: a custom element registry and a plain element object.
const made = []
globalThis.customElements = { whenDefined: async () => {} }
globalThis.CSSStyleSheet = undefined
globalThis.document = {
  createElement: () => {
    const element = {
      style: {}, listeners: {}, removed: false, startLayers: null, endLayers: null, position: 50,
      addEventListener (name, fn) { this.listeners[name] = fn },
      removeEventListener (name) { delete this.listeners[name] },
      remove () { this.removed = true; if (this.parent) this.parent.children = this.parent.children.filter(item => item !== this) }
    }
    made.push(element)
    return element
  }
}
const { createSwipe, mapHostFor } = require('../src/runtime/swipe.ts')
const options = { direction: 'horizontal', position: 40, startLabel: 'Left', endLabel: 'Right' }
const fakeView = () => {
  const ui = { added: [], removed: [], add (el, where) { this.added.push([el, where]) }, remove (el) { this.removed.push(el) } }
  return { ui }
}
const fakeMap = view => ({ view, children: [], appendChild (el) { el.parent = this; this.children.push(el) } })

test('divider goes in the map component, not view.ui, when the map is an arcgis-map', async () => {
  const view = fakeView(), map = fakeMap(view)
  const handle = await createSwipe(view, () => {}, ['a'], ['b'], options, map)
  const element = made.at(-1)
  assert.equal(map.children[0], element)
  assert.equal(element.referenceElement, map)
  assert.equal(view.ui.added.length, 0)
  assert.equal(element.position, 40)
  assert.deepEqual(element.startLayers.toArray(), ['a'])
  handle.destroy()
  assert.equal(element.removed, true)
  assert.equal(map.children.length, 0)
  assert.equal(view.ui.removed.length, 0)
})

test('falls back to view.ui when there is no map component', async () => {
  const view = fakeView()
  const handle = await createSwipe(view, () => {}, [], [], options)
  const element = made.at(-1)
  assert.equal(view.ui.added[0][0], element)
  assert.equal(view.ui.added[0][1], 'manual')
  assert.equal(element.view, view)
  handle.destroy()
  assert.equal(view.ui.removed[0], element)
})

test('a map component for a different view is not used', () => {
  const view = fakeView()
  assert.equal(mapHostFor(view, fakeMap({})), null)
  assert.equal(mapHostFor(view, fakeMap(view)) !== null, true)
  assert.equal(mapHostFor(view, null), null)
})
