import { describe, it, expect, beforeEach } from 'vitest'
import { InMemoryStocksRepository } from '../repositories/in-memory/stocks-repository'
import { RegisterUseCase } from './register'
import { ProductAlreadyExistsError } from './errors/product-already-exists-error'

let stocksRepository: InMemoryStocksRepository
let sut: RegisterUseCase

describe('Register Use Case', () => {
  beforeEach(() => {
    stocksRepository = new InMemoryStocksRepository()
    sut = new RegisterUseCase(stocksRepository)
  })

  it('should be able to register', async () => {
    const { product } = await sut.execute({
      name: 'Teste',
      value: 10,
      quantity: 5,
      code: 2,
    })

    expect(product.id).toEqual(expect.any(String))
  })

  it('should not be to register with same code', async () => {
    await sut.execute({
      name: 'Teste',
      value: 10,
      quantity: 5,
      code: 2,
    })

    await expect(() =>
      sut.execute({
        name: 'Teste',
        value: 10,
        quantity: 5,
        code: 2,
      }),
    ).rejects.toBeInstanceOf(ProductAlreadyExistsError)
  })
})
