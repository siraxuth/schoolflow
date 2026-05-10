import { PageContainer, SectionHeader, StatCard } from '@schoolflow/ui'
import { Bus, MapPin, Route, Users } from 'lucide-react'

export default function DashboardPage() {
  return (
    <PageContainer>
      <SectionHeader
        title="Dashboard"
        description="Real-time overview of your school transportation network"
      />

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Active Buses"
          value="0"
          description="On route right now"
          icon={<Bus className="h-5 w-5" />}
        />
        <StatCard
          title="Total Routes"
          value="0"
          description="Configured routes"
          icon={<Route className="h-5 w-5" />}
        />
        <StatCard
          title="Students"
          value="0"
          description="Registered students"
          icon={<Users className="h-5 w-5" />}
        />
        <StatCard
          title="Stops"
          value="0"
          description="Active pickup points"
          icon={<MapPin className="h-5 w-5" />}
        />
      </div>
    </PageContainer>
  )
}
