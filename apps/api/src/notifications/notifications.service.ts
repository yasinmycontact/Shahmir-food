import { Injectable, Logger } from '@nestjs/common';

export interface NotificationPayload {
  userId: string;
  channel: 'IN_APP' | 'SMS' | 'EMAIL';
  title: string;
  body: string;
}

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);

  async send(payload: NotificationPayload): Promise<{ queued: boolean; channel: string }> {
    if (payload.channel === 'IN_APP') {
      this.logger.log(`In-app notification for ${payload.userId}: ${payload.title}`);
      return { queued: true, channel: 'IN_APP' };
    }

    // SMS & Email are disabled until provider credentials are configured in .env
    this.logger.warn(`Channel ${payload.channel} skipped (provider not configured)`);
    return { queued: false, channel: payload.channel };
  }
}
