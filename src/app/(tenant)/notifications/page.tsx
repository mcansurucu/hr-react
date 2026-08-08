import {
  getNotifications,
  NotificationsScreen,
} from "@/features/notifications";

export default async function BildirimlerPage() {
  const notifications = await getNotifications();
  return <NotificationsScreen notifications={notifications} />;
}
