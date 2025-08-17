import { describe, it, expect, vi, beforeEach } from 'vitest'

import { Prisma } from '../generated/prisma/index'
import { InMemoryOrdersRepository } from '../repositories/in-memory/orders-repository.ts'
import { RegisterUseCase } from './register'
import { Stock } from '../external/stock.ts'
import { InvalidQuantityAvailableStock } from './errors/invalid-quantity-available-stock.ts'

let ordersRepository: InMemoryOrdersRepository
let stockService: Stock
let sut: RegisterUseCase

describe('Register Use Case', () => {
  beforeEach(() => {
    stockService = new Stock()
    ordersRepository = new InMemoryOrdersRepository()
    sut = new RegisterUseCase(ordersRepository, stockService)
  })

  it('should be able to register', async () => {
    vi.spyOn(stockService, 'getProductById').mockResolvedValue({
      id: 'p1',
      quantity: 10,
      value: 50,
    })

    vi.spyOn(stockService, 'updateProductQuantity').mockResolvedValue(null)

    const { order } = await sut.execute({
      quantity: 5,
      customer_email: 'bruno@email.com',
      customer_name: 'Bruno',
      product_id: 'p1',
    })

    expect(order.id).toEqual(expect.any(String))
    expect(order.quantity).toEqual(5)
    expect(order.value).toEqual(new Prisma.Decimal('250'))
  })

  it('should not be able to register without quantity necessary in stock', async () => {
    vi.spyOn(stockService, 'getProductById').mockResolvedValue({
      id: 'p1',
      quantity: 1,
      value: 50,
    })

    await expect(
      sut.execute({
        quantity: 5,
        customer_email: 'bruno@email.com',
        customer_name: 'Bruno',
        product_id: 'p1',
      }),
    ).rejects.toBeInstanceOf(InvalidQuantityAvailableStock)
  })
})
