import { cors } from '@elysiajs/cors'
import { swagger } from '@elysiajs/swagger'
import 'dotenv/config'
import { Elysia } from 'elysia'

import { env } from './config/env'
import { loggerMiddleware } from './middleware/logger'
import { healthRoutes } from './routes'
import { websocketRoutes } from './websocket'

const app = new Elysia()
  .use(
    cors({
      origin: env.CORS_ORIGIN,
      credentials: true,
    }),
  )
  .use(
    swagger({
      documentation: {
        info: {
          title: 'SchoolFlow API',
          version: '0.0.1',
          description: 'Real-time transportation intelligence API',
        },
        tags: [
          { name: 'health', description: 'Health check' },
          { name: 'buses', description: 'Bus management' },
          { name: 'routes', description: 'Route management' },
          { name: 'drivers', description: 'Driver management' },
        ],
      },
      path: '/docs',
    }),
  )
  .use(loggerMiddleware)
  .use(healthRoutes)
  .use(websocketRoutes)
  .listen(env.PORT)

console.log(`🚌 SchoolFlow API running at http://localhost:${env.PORT}`)
console.log(`📖 Swagger docs at http://localhost:${env.PORT}/docs`)

export type App = typeof app
