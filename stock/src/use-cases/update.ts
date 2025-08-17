import type { StocksRepository } from '../repositories/contracts/stocks-repository.ts'
import { ProductNotFoundError } from './errors/product-not-found-error.ts'

interface UpdateRequest {
  id: string
  name?: string
  value?: number
  quantity?: number
  code?: number
}

export class UpdateUseCase {
  private stocksRepository: StocksRepository

  constructor(stocksRepository: StocksRepository) {
    this.stocksRepository = stocksRepository
  }

  async execute({ id, name, value, quantity, code }: UpdateRequest) {
    const productExists = await this.stocksRepository.findById(id)

    if (!productExists) {
      throw new ProductNotFoundError()
    }

    const product = await this.stocksRepository.update(id, {
      id,
      name,
      value,
      quantity,
      code,
    })

    return { product }
  }
}
