import { describe, it, expect, beforeEach } from 'vitest'
import { InMemoryStocksRepository } from '../repositories/in-memory/stocks-repository'
import { UpdateUseCase } from './update'
import { ProductNotFoundError } from './errors/product-not-found-error'

let stocksRepository: InMemoryStocksRepository
let sut: UpdateUseCase

describe('Update Use Case', () => {
  beforeEach(() => {
    stocksRepository = new InMemoryStocksRepository()
    sut = new UpdateUseCase(stocksRepository)
  })

  it('should be able to update a product in stock', async () => {
    const registerProduct = await stocksRepository.create({
      name: 'Teste',
      value: 10,
      quantity: 5,
      code: 2,
    })

    const { product } = await sut.execute({
      id: registerProduct.id,
      name: 'Nome atualizado',
      value: 15.5,
      quantity: 5,
    })

    expect(product.name).toBe('Nome atualizado')
    expect(product.value.toNumber()).toBe(15.5)
    expect(product.quantity).toBe(5)
    expect(product.code).toBe(2)
  })

  it('should not be able to update product with not exists', async () => {
    await expect(() =>
      sut.execute({
        id: 'invalid_id',
        name: 'Teste',
        value: 10,
        quantity: 5,
        code: 2,
      }),
    ).rejects.toBeInstanceOf(ProductNotFoundError)
  })
})
