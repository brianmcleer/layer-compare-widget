// Minimal esri/core/Collection for node tests: keeps the items it was given.
module.exports = class Collection {
  constructor (items = []) { this.items = [...items] }
  toArray () { return [...this.items] }
}
module.exports.default = module.exports
