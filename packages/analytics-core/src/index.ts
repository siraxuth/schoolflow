export interface AnalyticsEvent {
  name: string
  properties?: Record<string, unknown>
  timestamp?: Date
  userId?: string
  sessionId?: string
}

export interface AnalyticsProvider {
  track(event: AnalyticsEvent): void | Promise<void>
  identify(userId: string, traits?: Record<string, unknown>): void | Promise<void>
  page(name: string, properties?: Record<string, unknown>): void | Promise<void>
}

export const EVENTS = {
  ROUTE_STARTED: 'route_started',
  ROUTE_COMPLETED: 'route_completed',
  BUS_LOCATION_UPDATED: 'bus_location_updated',
  GEOFENCE_ENTERED: 'geofence_entered',
  GEOFENCE_EXITED: 'geofence_exited',
  DRIVER_APP_OPENED: 'driver_app_opened',
  PARENT_APP_OPENED: 'parent_app_opened',
} as const
