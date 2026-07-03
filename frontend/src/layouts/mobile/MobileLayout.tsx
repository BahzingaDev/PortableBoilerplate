import React, { useCallback, useState } from 'react';
import { IconBar } from '../../components/nav/IconBar';
import { Sidebar } from '../../components/nav/Sidebar';
import { SidebarDrawer } from '../../components/nav/SidebarDrawer';
import { MobileTray } from '../../components/nav/Tray';
import { createMobileNavigationItems } from '../../components/nav/previewNavigation';
import {
  previewSidebarBottomCategories,
  previewSidebarCategories,
} from '../../components/nav/previewSidebar';
import { socialIconItems } from '../../components/nav/previewIconBars';
import { Footer } from '../../components/footers/Footer';
import { MobileNotificationSheet } from '../../components/identity/MobileNotificationSheet';
import { useNotifications } from '../../components/identity/NotificationProvider';

interface MobileLayoutProps {
  children: React.ReactNode;
}

export function MobileLayout({ children }: MobileLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const { unreadCount } = useNotifications();
  const closeSidebar = useCallback(() => setSidebarOpen(false), []);
  const closeNotifications = useCallback(() => setNotificationsOpen(false), []);
  const navigationItems = createMobileNavigationItems(
    () => setSidebarOpen((value) => !value),
    sidebarOpen,
    () => setNotificationsOpen((value) => !value),
    notificationsOpen,
    unreadCount,
  );

  return (
    <>
      <div className="mobile-layout layout-with-mobile-tray container-fluid px-3 py-3">
        <main className="content-area">{children}</main>
        <Footer />
        <MobileTray items={navigationItems} />
      </div>
      <SidebarDrawer open={sidebarOpen} onClose={closeSidebar}>
        <Sidebar
          brand="Portable Boilerplate"
          categories={previewSidebarCategories}
          bottomCategories={previewSidebarBottomCategories}
          activeItemId="dashboard"
          iconBar={(
            <IconBar
              items={socialIconItems}
              ariaLabel="Social media"
              variant="surface"
              size="small"
            />
          )}
          onNavigate={closeSidebar}
        />
      </SidebarDrawer>
      <MobileNotificationSheet open={notificationsOpen} onClose={closeNotifications} />
    </>
  );
}
