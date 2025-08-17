export class ProductAlreadyExistsError extends Error {
  constructor() {
    super('Product with this code already exists!')
  }
}
