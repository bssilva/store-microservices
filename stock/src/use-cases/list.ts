import type { StocksRepository } from '../repositories/contracts/stocks-repository.ts'

interface ListUseCaseRequest {
  page: number
  perPage: number
}

export class ListUseCase {
  private stocksRepository: StocksRepository

  constructor(stocksRepository: StocksRepository) {
    this.stocksRepository = stocksRepository
  }

  async execute({ page, perPage }: ListUseCaseRequest) {
    const products = await this.stocksRepository.list(page, perPage)

    return { products }
  }
}
