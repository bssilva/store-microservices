import { describe, it, expect, beforeEach } from 'vitest'
import { InMemoryOrdersRepository } from '../repositories/in-memory/orders-repository.ts'
import { ListUseCase } from './list.ts'
import { Prisma } from '../generated/prisma/index'

let ordersRepository: InMemoryOrdersRepository
let sut: ListUseCase

describe('List Use Case', () => {
  beforeEach(() => {
    ordersRepository = new InMemoryOrdersRepository()
    sut = new ListUseCase(ordersRepository)
  })

  it('should be able to list all orders', async () => {
    await ordersRepository.create({
      quantity: 5,
      customer_email: 'bruno@email.com',
      customer_name: 'Bruno',
      product_id: 'p1',
      value: new Prisma.Decimal('250'),
    })

    const { orders } = await sut.execute({ page: 1, perPage: 10 })

    expect(orders[0].product_id).toEqual('p1')
    expect(orders[0].quantity).toEqual(5)
    expect(orders[0].value).toEqual(new Prisma.Decimal('250'))
  })

  it('should be return empty if not orders registered', async () => {
    const { orders } = await sut.execute({ page: 1, perPage: 10 })

    expect(orders).toEqual([])
  })
})
