export type NotificationChannel = 'push' | 'sms' | 'email'

export interface NotificationPayload {
  title: string
  body: string
  data?: Record<string, string>
  channel: NotificationChannel
  recipientToken?: string
  recipientPhone?: string
  recipientEmail?: string
}

export interface NotificationResult {
  success: boolean
  messageId?: string
  error?: string
}

export interface NotificationProvider {
  send(payload: NotificationPayload): Promise<NotificationResult>
}
