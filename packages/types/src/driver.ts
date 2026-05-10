export type DriverStatus = 'available' | 'on_route' | 'off_duty'

export interface Driver {
  id: string
  userId: string
  licenseNumber: string
  status: DriverStatus
  assignedBusId?: string
  createdAt: Date
  updatedAt: Date
}
