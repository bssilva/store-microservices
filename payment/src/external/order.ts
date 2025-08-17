import { env } from '../env/index.ts'
import type { OrderService } from './contracts/order.ts'

const { ORDER_API_URL } = env

export class Order implements OrderService {
  async updateOrderStatus(orderId: string, newStatus: string) {
    const response = await fetch(`${ORDER_API_URL}/${orderId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ status: newStatus }),
    })

    const { order } = await response.json()
    console.log(order)
    return order
  }
}
