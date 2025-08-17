import { describe, it, expect, beforeEach } from 'vitest'
import { InMemoryOrdersRepository } from '../repositories/in-memory/orders-repository.ts'
import { UpdateUseCase } from './update'
import { OrderNotFound } from './errors/order-not-found.ts'

let ordersRepository: InMemoryOrdersRepository
let sut: UpdateUseCase

describe('Update Use Case', () => {
  beforeEach(() => {
    ordersRepository = new InMemoryOrdersRepository()
    sut = new UpdateUseCase(ordersRepository)
  })

  it('should be able to update the status a order', async () => {
    const registerOrder = await ordersRepository.create({
      customer_name: 'Bruno',
      customer_email: 'Bruno@email.com',
      product_id: 'p1',
      quantity: 1,
      value: 10,
    })

    const { order } = await sut.execute({
      id: registerOrder.id,
      status: 'paid',
    })

    expect(order.status).toBe('paid')
    expect(order.id).toBe(registerOrder.id)
  })

  it('should not be able update to order if not exists', async () => {
    await expect(() =>
      sut.execute({
        id: 'invalid_id',
        status: 'rejected',
      }),
    ).rejects.toBeInstanceOf(OrderNotFound)
  })
})
