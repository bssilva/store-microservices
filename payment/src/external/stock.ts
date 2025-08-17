import { env } from '../env/index.ts'
import type { StockService } from './contracts/stock.ts'

const { STOCK_API_URL } = env

export class Stock implements StockService {
  async updateProductQuantity(productId: string, newQuantity: number) {
    const response = await fetch(`${STOCK_API_URL}/${productId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ quantity: newQuantity }),
    })

    const { product } = await response.json()
    console.log(product)

    return product
  }

  async getProductById(productId: string) {
    const response = await fetch(`${STOCK_API_URL}/${productId}`, {
      method: 'GET',
    })

    const { product } = await response.json()

    return product
  }
}
