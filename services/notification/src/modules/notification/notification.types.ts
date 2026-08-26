export interface NotificationCreate {
  userId: string;
  type: string;
  title: string;
  message: string;
  data: unknown;
}

