import type { Order, Prisma } from '../../generated/prisma/index.js'
import { prisma } from '../../lib/prisma.ts'

import type { OrdersRepository } from '../contracts/orders-repository.ts'

export class PrismaOrdersRepository implements OrdersRepository {
  async create(data: Prisma.OrderCreateInput) {
    const order = await prisma.order.create({
      data,
    })

    return order
  }

  async findById(id: string): Promise<Order | null> {
    const order = await prisma.order.findUnique({
      where: { id },
    })

    return order
  }

  async list(page: number, perPage: number): Promise<Order[] | []> {
    const orders = await prisma.order.findMany({
      skip: (page - 1) * perPage,
      take: perPage,
      orderBy: { created_at: 'desc' },
    })

    return orders
  }

  async update(
    id: string,
    data: Prisma.OrderUpdateArgs['data'],
  ): Promise<Order> {
    const order = await prisma.order.update({
      data,
      where: { id },
    })

    return order
  }
}
