import type { OrdersRepository } from '../repositories/contracts/orders-repository.ts'
import type { StockService } from '../external/contracts/stock.ts'
import type { Rabbit } from '../external/rabbit.ts'

import { InvalidQuantityAvailableStock } from './errors/invalid-quantity-available-stock.ts'

interface RegisterRequest {
  quantity: number
  product_id: string
  customer_name: string
  customer_email: string
}

export class RegisterUseCase {
  private ordersRepository: OrdersRepository
  private stockService: StockService
  private rabbitMQ: Rabbit

  constructor(
    ordersRepository: OrdersRepository,
    stockService: StockService,
    rabbitMQ: Rabbit,
  ) {
    this.ordersRepository = ordersRepository
    this.stockService = stockService
    this.rabbitMQ = rabbitMQ
  }

  async execute({
    quantity,
    product_id,
    customer_name,
    customer_email,
  }: RegisterRequest) {
    const productDetails = await this.stockService.getProductById(product_id)

    if (!productDetails || quantity > productDetails.quantity) {
      throw new InvalidQuantityAvailableStock()
    }

    const value = quantity * productDetails.value
    const order = await this.ordersRepository.create({
      status: 'created',
      value,
      quantity,
      product_id,
      customer_name,
      customer_email,
    })

    const newQuantity = productDetails.quantity - quantity

    await this.stockService.updateProductQuantity(product_id, newQuantity)

    await this.rabbitMQ.publishOrderCreated(order)

    return { order }
  }
}
