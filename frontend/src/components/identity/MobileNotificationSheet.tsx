import { BottomSheet } from '../drawers/Drawer';
import { NotificationList } from './NotificationList';

interface MobileNotificationSheetProps {
  open: boolean;
  onClose: () => void;
}

export function MobileNotificationSheet({ open, onClose }: MobileNotificationSheetProps) {
  return (
    <BottomSheet
      id="mobile-notification-sheet"
      open={open}
      onClose={onClose}
      title="Notifications"
      description="Your latest updates and activity."
      size="large"
    >
      <NotificationList onNavigate={onClose} mobile />
    </BottomSheet>
  );
}
