import type { OrdersRepository } from '../repositories/contracts/orders-repository.ts'

interface ListUseCaseRequest {
  page: number
  perPage: number
}

export class ListUseCase {
  private ordersRepository: OrdersRepository

  constructor(ordersRepository: OrdersRepository) {
    this.ordersRepository = ordersRepository
  }

  async execute({ page, perPage }: ListUseCaseRequest) {
    const orders = await this.ordersRepository.list(page, perPage)

    return { orders }
  }
}
