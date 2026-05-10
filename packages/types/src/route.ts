export interface RouteStop {
  id: string
  name: string
  lat: number
  lng: number
  order: number
  estimatedArrival?: Date
}

export interface Route {
  id: string
  name: string
  schoolId: string
  stops: RouteStop[]
  activeAt: string
  createdAt: Date
  updatedAt: Date
}
