import { Elysia, t } from 'elysia'

export const websocketRoutes = new Elysia({ prefix: '/ws' }).ws('/live', {
  body: t.Object({
    event: t.String(),
    payload: t.Any(),
  }),
  message(ws, message) {
    ws.send(
      JSON.stringify({
        event: 'ack',
        payload: message,
        timestamp: new Date().toISOString(),
      }),
    )
  },
  open(ws) {
    console.log(`WS connected: ${ws.id}`)
  },
  close(ws) {
    console.log(`WS disconnected: ${ws.id}`)
  },
})
