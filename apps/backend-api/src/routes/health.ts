import { Elysia } from 'elysia'

export const healthRoutes = new Elysia({ prefix: '/health' }).get('/', () => ({
  status: 'ok',
  timestamp: new Date().toISOString(),
  version: process.env['npm_package_version'] ?? '0.0.0',
}))
