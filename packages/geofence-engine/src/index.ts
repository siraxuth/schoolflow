export type GeofenceShape = 'circle' | 'polygon'

export interface CircleGeofence {
  id: string
  shape: 'circle'
  center: { lat: number; lng: number }
  radiusMeters: number
  label: string
}

export interface PolygonGeofence {
  id: string
  shape: 'polygon'
  coordinates: Array<{ lat: number; lng: number }>
  label: string
}

export type Geofence = CircleGeofence | PolygonGeofence

export function isPointInCircle(
  point: { lat: number; lng: number },
  fence: CircleGeofence,
): boolean {
  const R = 6371000
  const dLat = toRad(point.lat - fence.center.lat)
  const dLng = toRad(point.lng - fence.center.lng)
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(fence.center.lat)) * Math.cos(toRad(point.lat)) * Math.sin(dLng / 2) ** 2
  const distance = R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return distance <= fence.radiusMeters
}

function toRad(deg: number): number {
  return (deg * Math.PI) / 180
}
