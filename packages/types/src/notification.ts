export type NotificationType =
  | 'bus_approaching'
  | 'bus_arrived'
  | 'bus_departed'
  | 'bus_delayed'
  | 'route_started'
  | 'route_completed'
  | 'emergency'

export interface Notification {
  id: string
  type: NotificationType
  title: string
  body: string
  recipientId: string
  data?: Record<string, unknown>
  sentAt: Date
  readAt?: Date
}
