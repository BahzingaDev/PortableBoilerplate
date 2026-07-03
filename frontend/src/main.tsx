import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { ToastProvider } from './components/feedback/ToastProvider';
import { NotificationProvider } from './components/identity/NotificationProvider';
import { previewNotifications } from './components/identity/previewIdentity';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/general/reset.css';
import './styles/general/global.css';
import './styles/general/buttons.css';
import './styles/general/accordions.css';
import './styles/general/activity.css';
import './styles/general/breadcrumbs.css';
import './styles/general/calendar.css';
import './styles/general/carousel.css';
import './styles/general/combobox.css';
import './styles/general/comments.css';
import './styles/general/code-blocks.css';
import './styles/general/datetime.css';
import './styles/general/dialogs.css';
import './styles/general/drawers.css';
import './styles/general/events.css';
import './styles/general/dropdowns.css';
import './styles/general/engagement.css';
import './styles/general/floating-buttons.css';
import './styles/general/file-upload.css';
import './styles/general/forms.css';
import './styles/general/gallery.css';
import './styles/general/icon-bars.css';
import './styles/general/identity.css';
import './styles/general/layout.css';
import './styles/general/menus.css';
import './styles/general/navigation.css';
import './styles/general/overlays.css';
import './styles/general/progress.css';
import './styles/general/rich-editor.css';
import './styles/general/segmented.css';
import './styles/general/sliders.css';
import './styles/general/split-panes.css';
import './styles/general/states.css';
import './styles/general/tables.css';
import './styles/general/tabs.css';
import './styles/general/tags.css';
import './styles/general/toasts.css';
import './styles/general/tree.css';
import './styles/general/wizard.css';
import './styles/desktop/desktop.css';
import './styles/mobile/mobile.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ToastProvider>
      <NotificationProvider initialItems={previewNotifications}>
        <App />
      </NotificationProvider>
    </ToastProvider>
  </React.StrictMode>
);
