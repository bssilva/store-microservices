import type { Prisma } from '../../generated/prisma/index.js'
import { prisma } from '../../lib/prisma.ts'

import type { NotificationsRepository } from '../contracts/notifications-repository.ts'

export class PrismaNotificationsRepository implements NotificationsRepository {
  async create(data: Prisma.NotificationCreateInput) {
    const notification = await prisma.notification.create({
      data,
    })

    return notification
  }
}
