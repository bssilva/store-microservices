import { Prisma } from '../generated/prisma/index'
import { describe, it, expect, beforeEach } from 'vitest'

import { InMemoryOrdersRepository } from '../repositories/in-memory/orders-repository.ts'
import { FindByIdUseCase } from './find-by-id'
import { OrderNotFound } from './errors/order-not-found.ts'

let ordersRepository: InMemoryOrdersRepository
let sut: FindByIdUseCase

describe('Find by id Use Case', () => {
  beforeEach(() => {
    ordersRepository = new InMemoryOrdersRepository()
    sut = new FindByIdUseCase(ordersRepository)
  })

  it('should be able to find order by id', async () => {
    const registerOrder = await ordersRepository.create({
      quantity: 5,
      customer_email: 'bruno@email.com',
      customer_name: 'Bruno',
      product_id: 'p1',
      value: new Prisma.Decimal('250'),
    })

    const { order } = await sut.execute({ id: registerOrder.id })

    expect(order.id).toEqual(registerOrder.id)
  })

  it('should not be find order with invalid id', async () => {
    await expect(() =>
      sut.execute({ id: 'invalid_id' }),
    ).rejects.toBeInstanceOf(OrderNotFound)
  })
})
