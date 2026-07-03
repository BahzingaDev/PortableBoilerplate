import React, { useCallback, useState } from 'react';
import { CategorizedDropdown } from '../../components/nav/CategorizedDropdown';
import { IconBar } from '../../components/nav/IconBar';
import { Sidebar } from '../../components/nav/Sidebar';
import { SidebarDrawer } from '../../components/nav/SidebarDrawer';
import { TopNav } from '../../components/nav/TopNav';
import { desktopNavigationItems } from '../../components/nav/previewNavigation';
import { socialIconItems } from '../../components/nav/previewIconBars';
import { NotificationCentre } from '../../components/identity/NotificationCentre';
import { UserMenu } from '../../components/identity/UserMenu';
import { previewUserMenuItems } from '../../components/identity/previewIdentity';
import {
  dropdownTriggerIcon,
  previewDropdownCategories,
} from '../../components/nav/previewDropdown';
import {
  previewSidebarBottomCategories,
  previewSidebarCategories,
} from '../../components/nav/previewSidebar';
import { Footer } from '../../components/footers/Footer';

interface DesktopLayoutProps {
  children: React.ReactNode;
}

export function DesktopLayout({ children }: DesktopLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const closeSidebar = useCallback(() => setSidebarOpen(false), []);

  return (
    <>
      <div className="desktop-layout container-xl px-4 py-4">
        <TopNav
          brand={<span>Portable Boilerplate</span>}
          items={desktopNavigationItems}
          iconBar={(
            <IconBar items={socialIconItems} ariaLabel="Social media" size="small" />
          )}
          actions={(
            <>
              <CategorizedDropdown
                triggerLabel="Browse"
                triggerIcon={dropdownTriggerIcon}
                triggerClassName="button button-animated-gradient-border"
                categories={previewDropdownCategories}
                layout="columns"
              />
              <a className="button button-call-to-action button-small" href="#features">
                Get started
              </a>
              <NotificationCentre />
              <UserMenu
                user={{ name: 'Alex Morgan', email: 'alex@example.com', status: 'online' }}
                items={previewUserMenuItems}
              />
            </>
          )}
          menuOpen={sidebarOpen}
          onMenuClick={() => setSidebarOpen((value) => !value)}
          sticky
        />
        <main className="content-area">{children}</main>
        <Footer />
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
    </>
  );
}
