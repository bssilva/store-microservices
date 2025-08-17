import { describe, it, expect, beforeEach } from 'vitest'
import { InMemoryStocksRepository } from '../repositories/in-memory/stocks-repository'
import { FindByIdUseCase } from './find-by-id'
import { ProductNotFoundError } from './errors/product-not-found-error.ts'

let stocksRepository: InMemoryStocksRepository
let sut: FindByIdUseCase

describe('Find by id Use Case', () => {
  beforeEach(() => {
    stocksRepository = new InMemoryStocksRepository()
    sut = new FindByIdUseCase(stocksRepository)
  })

  it('should be able to find product by id', async () => {
    const registerProduct = await stocksRepository.create({
      name: 'Teste',
      value: 10,
      quantity: 5,
      code: 2,
    })

    const { product } = await sut.execute({ id: registerProduct.id })

    expect(product.id).toEqual(registerProduct.id)
  })

  it('should not be find product with invalid id', async () => {
    await expect(() =>
      sut.execute({ id: 'invalid_id' }),
    ).rejects.toBeInstanceOf(ProductNotFoundError)
  })
})
