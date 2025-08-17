import { Prisma, Order } from '../../generated/prisma/index'
import type { OrdersRepository } from '../contracts/orders-repository.ts'
import { randomUUID } from 'node:crypto'

export class InMemoryOrdersRepository implements OrdersRepository {
  items: Order[] = []

  async create(data: Prisma.OrderCreateInput) {
    const order = {
      id: randomUUID(),
      status: data.status || 'created',
      value: new Prisma.Decimal(data.value.toString()),
      quantity: data.quantity,
      product_id: data.product_id,
      customer_name: data.customer_name,
      customer_email: data.customer_email,
      created_at: new Date(),
    }

    this.items.push(order)

    return order
  }

  async findById(id: string) {
    const order = this.items.find((item) => item.id === id)

    if (!order) return null

    return order
  }

  async list(page: number, perPage: number): Promise<Order[] | []> {
    const start = (page - 1) * perPage
    const end = page * perPage

    const orders = this.items.slice(start, end)

    return orders
  }

  async update(id: string, data: Prisma.OrderUpdateInput): Promise<Order> {
    const index = this.items.findIndex((item) => item.id === id)

    if (index === -1) {
      throw new Error('Order not found')
    }

    const current = this.items[index]

    const order: Order = {
      ...current,
      status: (data.status as Order['status']) ?? current.status,
    }

    this.items[index] = order

    return order
  }
}
