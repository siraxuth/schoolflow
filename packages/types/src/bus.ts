export type BusStatus = 'active' | 'idle' | 'maintenance' | 'offline'

export interface Bus {
  id: string
  plateNumber: string
  capacity: number
  status: BusStatus
  currentLocation?: GeoPoint
  driverId?: string
  routeId?: string
  createdAt: Date
  updatedAt: Date
}

export interface GeoPoint {
  lat: number
  lng: number
  heading?: number
  speed?: number
  accuracy?: number
  timestamp: Date
}
