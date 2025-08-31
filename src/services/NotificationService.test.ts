import { NotificationService } from './NotificationService';
import PushNotification from 'react-native-push-notification';

describe('NotificationService', () => {
  let notificationService: NotificationService;

  beforeEach(() => {
    jest.clearAllMocks();
    notificationService = new NotificationService();
  });

  it('configures push notifications correctly', () => {
    expect(PushNotification.configure).toHaveBeenCalled();
  });

  it('sends local notification', () => {
    notificationService.localNotification('Test Title', 'Test Message');
    expect(PushNotification.localNotification).toHaveBeenCalledWith({
      title: 'Test Title',
      message: 'Test Message',
      playSound: true,
      soundName: 'default',
    });
  });

  // Add more tests as needed for other methods
});
