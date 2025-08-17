import type { StocksRepository } from '../repositories/contracts/stocks-repository.ts'
import { ProductNotFoundError } from './errors/product-not-found-error.ts'

interface FindByIdUseCaseRequest {
  id: string
}

export class FindByIdUseCase {
  private stocksRepository: StocksRepository

  constructor(stocksRepository: StocksRepository) {
    this.stocksRepository = stocksRepository
  }

  async execute({ id }: FindByIdUseCaseRequest) {
    const product = await this.stocksRepository.findById(id)

    if (!product) {
      throw new ProductNotFoundError()
    }

    return { product }
  }
}
