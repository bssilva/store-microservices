import { describe, it, expect, beforeEach } from 'vitest'
import { InMemoryStocksRepository } from '../repositories/in-memory/stocks-repository'
import { ListUseCase } from './list.ts'

let stocksRepository: InMemoryStocksRepository
let sut: ListUseCase

describe('List Use Case', () => {
  beforeEach(() => {
    stocksRepository = new InMemoryStocksRepository()
    sut = new ListUseCase(stocksRepository)
  })

  it('should be able to list all products', async () => {
    await stocksRepository.create({
      name: 'Teste Listagem',
      value: 10,
      quantity: 5,
      code: 2,
    })

    const { products } = await sut.execute({ page: 1, perPage: 10 })

    expect(products[0].name).toBe('Teste Listagem')
  })

  it('should be return empty if not products registered', async () => {
    const { products } = await sut.execute({ page: 1, perPage: 10 })

    expect(products).toEqual([])
  })
})
