import { $Enums } from '../generated/prisma/index.js'
import type { OrdersRepository } from '../repositories/contracts/orders-repository.ts'
import { OrderNotFound } from './errors/order-not-found.ts'

interface UpdateRequest {
  id: string
  status: $Enums.StatusOrder
}

export class UpdateUseCase {
  private ordersRepository: OrdersRepository

  constructor(ordersRepository: OrdersRepository) {
    this.ordersRepository = ordersRepository
  }

  async execute({ id, status }: UpdateRequest) {
    const orderExists = await this.ordersRepository.findById(id)

    if (!orderExists) {
      throw new OrderNotFound()
    }

    const order = await this.ordersRepository.update(id, {
      status,
    })

    return { order }
  }
}
