import type { Prisma } from '../../generated/prisma/index.js'
import { prisma } from '../../lib/prisma.ts'

import type { PaymentsRepository } from '../contracts/payments-repository.ts'

export class PrismaPaymentsRepository implements PaymentsRepository {
  async create(data: Prisma.PaymentCreateInput) {
    const payment = await prisma.payment.create({
      data,
    })

    return payment
  }
}
