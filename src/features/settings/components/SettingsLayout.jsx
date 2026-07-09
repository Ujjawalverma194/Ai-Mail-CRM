import React from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Settings, 
  User, 
  Mail, 
  Sparkles, 
  Bell, 
  Shield, 
  Link as LinkIcon, 
  CreditCard, 
  Activity, 
  Database 
} from 'lucide-react';
import '../styles/Settings.css';

const settingsNavigation = [
  { name: 'General', path: '/settings/general', icon: Settings },
  { name: 'Preferences', path: '/settings/preferences', icon: User },
  { name: 'Email', path: '/settings/email', icon: Mail },
  { name: 'AI Settings', path: '/settings/ai', icon: Sparkles },
  { name: 'Notifications', path: '/settings/notifications', icon: Bell },
  { name: 'Security', path: '/settings/security', icon: Shield },
  { name: 'Integrations', path: '/settings/integrations', icon: LinkIcon },
  { name: 'Billing', path: '/settings/billing', icon: CreditCard },
  { name: 'Audit Logs', path: '/settings/audit', icon: Activity },
  { name: 'Backup & Restore', path: '/settings/backup', icon: Database },
];

export default function SettingsLayout() {
  const location = useLocation();

  return (
    <div className="settings-layout">
      {/* Sidebar Navigation */}
      <aside className="settings-sidebar">
        <div className="settings-sidebar-header">
          <h1>Settings</h1>
          <p>Manage your workspace preferences</p>
        </div>
        <nav className="settings-nav">
          {settingsNavigation.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) => 
                  `settings-nav-item ${isActive ? 'active' : ''}`
                }
              >
                <Icon />
                {item.name}
              </NavLink>
            );
          })}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="settings-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="settings-page"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
