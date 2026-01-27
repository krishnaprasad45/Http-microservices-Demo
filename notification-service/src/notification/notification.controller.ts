import { Body, Controller, Post } from '@nestjs/common';

@Controller('notify')
export class NotificationController {
  @Post()
  sendNotification(@Body() body: any) {
    console.log('Notification received:', body);

    return {
      message: 'Notification sent successfully',
    };
  }
}
