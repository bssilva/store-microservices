import amqp from 'amqplib'
import type { Order } from '../generated/prisma'

const EXCHANGE = 'events_order'
const EXCHANGE_TYPE = 'topic'

let channel, connection

export class Rabbit {
  async initRabbit() {
    connection = await amqp.connect('amqp://user:password@rabbitmq:5672')
    channel = await connection.createChannel()
  }

  async setup() {
    await this.initRabbit()

    await channel.assertExchange(EXCHANGE, EXCHANGE_TYPE, { durable: true })

    const paymentsQueue = 'payments_queue'
    await channel.assertQueue(paymentsQueue, { durable: true })
    await channel.bindQueue(paymentsQueue, EXCHANGE, 'order.created')
  }

  async publishOrderCreated(order: Order) {
    await this.setup()

    await channel.assertExchange(EXCHANGE, EXCHANGE_TYPE, { durable: true })

    const payload = {
      event: 'order.created',
      timestamp: new Date().toISOString(),
      data: order,
    }

    channel.publish(
      EXCHANGE,
      'order.created',
      Buffer.from(JSON.stringify(payload)),
      {
        persistent: true,
      },
    )

    await channel.close()
    await connection.close()
  }
}
