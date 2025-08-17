import type { StocksRepository } from '../repositories/contracts/stocks-repository.ts'
import { ProductAlreadyExistsError } from './errors/product-already-exists-error.ts'

interface RegisterRequest {
  name: string
  value: number
  quantity: number
  code: number
}

export class RegisterUseCase {
  private stocksRepository: StocksRepository

  constructor(stocksRepository: StocksRepository) {
    this.stocksRepository = stocksRepository
  }

  async execute({ name, value, quantity, code }: RegisterRequest) {
    const productWithSameCode = await this.stocksRepository.findByCode(code)

    if (productWithSameCode) {
      throw new ProductAlreadyExistsError()
    }

    const product = await this.stocksRepository.create({
      name,
      value,
      quantity,
      code,
    })

    return { product }
  }
}
