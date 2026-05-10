import type { Elysia } from 'elysia'

export function loggerMiddleware(app: Elysia) {
  return app
    .onRequest(({ request }) => {
      const start = Date.now()
      ;(request as Request & { _start: number })._start = start
    })
    .onAfterResponse(({ request, set }) => {
      const start = (request as Request & { _start?: number })._start ?? Date.now()
      const duration = Date.now() - start
      const method = request.method
      const url = new URL(request.url).pathname
      const status = set.status ?? 200
      console.log(`${method} ${url} ${String(status)} ${String(duration)}ms`)
    })
}
