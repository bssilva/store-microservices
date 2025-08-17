import { Rabbit } from './external/rabbit.ts'

const rabbit = new Rabbit()
await rabbit.consumerPaymentProcessed()
