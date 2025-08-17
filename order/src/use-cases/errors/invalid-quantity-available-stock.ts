export class InvalidQuantityAvailableStock extends Error {
  constructor() {
    super('Without available this quantity in stock.')
  }
}
