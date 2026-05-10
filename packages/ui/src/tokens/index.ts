export const colors = {
  primary: '#2563EB',
  secondary: '#F8FAFC',
  amber: '#F59E0B',
  success: '#10B981',
  danger: '#EF4444',
  muted: '#64748B',
  mutedForeground: '#94A3B8',
  surface: '#FFFFFF',
  surfaceDark: '#0F172A',
  border: '#E2E8F0',
  borderDark: '#1E293B',
} as const

export const radius = {
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '20px',
} as const

export const fontFamily = {
  sans: 'Inter, system-ui, sans-serif',
  display: 'Kanit, Inter, system-ui, sans-serif',
} as const

export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '24px',
  '2xl': '32px',
  '3xl': '48px',
} as const

export type ColorToken = keyof typeof colors
export type RadiusToken = keyof typeof radius
