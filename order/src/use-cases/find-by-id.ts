import type { OrdersRepository } from '../repositories/contracts/orders-repository.ts'
import { OrderNotFound } from './errors/order-not-found.ts'

interface FindByIdUseCaseRequest {
  id: string
}

export class FindByIdUseCase {
  private ordersRepository: OrdersRepository

  constructor(ordersRepository: OrdersRepository) {
    this.ordersRepository = ordersRepository
  }

  async execute({ id }: FindByIdUseCaseRequest) {
    const order = await this.ordersRepository.findById(id)

    if (!order) {
      throw new OrderNotFound()
    }

    return { order }
  }
}
