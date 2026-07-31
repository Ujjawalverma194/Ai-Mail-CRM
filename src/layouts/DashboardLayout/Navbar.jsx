import React, { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Bell, Menu, Sun, Moon, Monitor, ChevronRight, Settings, User, LogOut } from 'lucide-react';
import { generateBreadcrumbs } from '../../utils/breadcrumb';
import { useTheme } from '../../context/ThemeContext';
import { useNotifications } from '../../context/NotificationContext';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

export default function Navbar({ onMenuClick }) {
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const location = useLocation();
  const breadcrumbs = generateBreadcrumbs(location.pathname);
  
  const { theme, toggleTheme } = useTheme();
  const { unreadCount, setIsDrawerOpen } = useNotifications();
  const { user, logout } = useAuth();

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button className="mobile-menu-btn" onClick={onMenuClick}>
          <Menu size={24} />
        </button>

        <div className="breadcrumbs desktop-only">
          {breadcrumbs.map((crumb, index) => (
            <React.Fragment key={crumb.path}>
              <Link to={crumb.path} className="breadcrumb-link">
                {crumb.name}
              </Link>
              {index < breadcrumbs.length - 1 && (
                <ChevronRight size={14} className="breadcrumb-separator" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="navbar-right">
        <motion.div 
          className={"search-container " + (isSearchFocused ? "focused" : "")}
          animate={{ width: isSearchFocused ? 280 : 200 }}
          transition={{ duration: 0.2 }}
        >
          <Search size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder="Ctrl + K to search" 
            className="search-input"
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setIsSearchFocused(false)}
            onClick={() => window.dispatchEvent(new Event('open-command-palette'))}
          />
        </motion.div>

        <div className="navbar-actions">
          <button 
            className={`theme-toggle-switch ${theme === 'dark' ? 'dark' : 'light'}`} 
            onClick={toggleTheme} 
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          >
            <div className="theme-toggle-handle">
              {theme === 'dark' ? <Moon size={14} /> : <Sun size={14} />}
            </div>
          </button>
          
          <button className="icon-btn notification-btn" onClick={() => setIsDrawerOpen(true)}>
            <Bell size={20} />
            {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
          </button>

          <div className="user-profile-trigger" style={{ position: 'relative' }}>
            <div 
              className="user-avatar" 
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              style={{ cursor: 'pointer' }}
            >
              <span className="avatar-initials">{user?.name ? user.name.substring(0, 2).toUpperCase() : 'JD'}</span>
            </div>
            
            <AnimatePresence>
              {isProfileOpen && (
                <>
                  <div style={{ position: 'fixed', inset: 0, zIndex: 90 }} onClick={() => setIsProfileOpen(false)} />
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    style={{ position: 'absolute', top: 'calc(100% + 8px)', right: 0, width: '220px', backgroundColor: 'var(--bg-surface)', borderRadius: '8px', boxShadow: 'var(--shadow-md)', border: '1px solid var(--border-divider)', zIndex: 100, overflow: 'hidden' }}
                  >
                    <div style={{ padding: '16px', borderBottom: '1px solid var(--border-divider)' }}>
                      <p style={{ margin: 0, fontWeight: 600, color: 'var(--text-primary)' }}>{user?.name || 'John Doe'}</p>
                      <p style={{ margin: '4px 0 0', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{user?.email || 'john@example.com'}</p>
                    </div>
                    <div style={{ padding: '8px' }}>
                      <Link to="/profile" onClick={() => setIsProfileOpen(false)} className="dropdown-link">
                        <User size={16} /> Profile
                      </Link>
                      <Link to="/settings" onClick={() => setIsProfileOpen(false)} className="dropdown-link">
                        <Settings size={16} /> Settings
                      </Link>
                    </div>
                    <div style={{ padding: '8px', borderTop: '1px solid var(--border-divider)' }}>
                      <button onClick={() => { setIsProfileOpen(false); logout(); }} className="dropdown-link text-danger" style={{ width: '100%', border: 'none', background: 'none' }}>
                        <LogOut size={16} /> Log Out
                      </button>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
}
