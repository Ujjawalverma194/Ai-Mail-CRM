import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronRight, LogOut, PanelLeftClose, PanelLeftOpen, Send } from 'lucide-react';
import { navigationConfig, bottomNavigationConfig } from '../../constants/navigation';
import { useAuth } from '../../context/AuthContext';
import './Sidebar.css';

const NavItem = ({ item, isCollapsed }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isActive = location.pathname.startsWith(item.path);

  if (item.isNested) {
    return (
      <div className="nav-item-nested">
        <button 
          className={"nav-link " + (isActive ? "active" : "")}
          onClick={() => setIsOpen(!isOpen)}
        >
          <div className="nav-link-left">
            <item.icon size={20} className="nav-icon" />
            <AnimatePresence>
              {!isCollapsed && (
                <motion.span
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  style={{ whiteSpace: 'nowrap', overflow: 'hidden' }}
                >
                  {item.title}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
          {!isCollapsed && (
            <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
              <ChevronDown size={16} />
            </motion.div>
          )}
        </button>
        
        <AnimatePresence>
          {isOpen && !isCollapsed && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="nav-children"
            >
              {item.children.map(child => (
                <NavLink 
                  key={child.path} 
                  to={child.path} 
                  className={({ isActive }) => "nav-link-child " + (isActive ? "active-child" : "")}
                >
                  {child.title}
                </NavLink>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <NavLink 
      to={item.path} 
      className={({ isActive }) => "nav-link " + (isActive ? "active" : "")}
      title={isCollapsed ? item.title : ''}
    >
      <div className="nav-link-left">
        <item.icon size={20} className="nav-icon" />
        <AnimatePresence>
          {!isCollapsed && (
            <motion.span
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              style={{ whiteSpace: 'nowrap', overflow: 'hidden' }}
            >
              {item.title}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
      <AnimatePresence>
        {!isCollapsed && isActive && (
          <motion.div 
            layoutId="activeNav" 
            className="active-indicator"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
      </AnimatePresence>
    </NavLink>
  );
};

export default function Sidebar({ isCollapsed, setIsCollapsed, isMobileOpen, setIsMobileOpen }) {
  const { logout } = useAuth();
  
  return (
    <motion.aside 
      className={"sidebar " + (isCollapsed ? "collapsed " : "") + (isMobileOpen ? "mobile-open" : "")}
      initial={false}
      animate={{ width: isCollapsed ? 80 : 260 }}
      transition={{ type: "spring", bounce: 0, duration: 0.3 }}
    >
      <div className="sidebar-header" style={{ justifyContent: isCollapsed ? 'center' : 'space-between' }}>
        <AnimatePresence mode="wait">
          {!isCollapsed && (
            <motion.div 
              className="brand-container"
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
            >
              <div className="brand-logo">
                <Send size={18} color="#ffffff" strokeWidth={2.5} />
              </div>
              <h2 className="brand-text">CRM</h2>
            </motion.div>
          )}
        </AnimatePresence>
        
        <motion.button 
          className="collapse-btn desktop-only"
          onClick={() => setIsCollapsed(!isCollapsed)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          layout
        >
          {isCollapsed ? <PanelLeftOpen size={20} /> : <PanelLeftClose size={20} />}
        </motion.button>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section">
          {navigationConfig.map(item => (
            <NavItem key={item.path} item={item} isCollapsed={isCollapsed} />
          ))}
        </div>

        <div className="sidebar-divider" />

        <div className="nav-section">
          {bottomNavigationConfig.map(item => (
            <NavItem key={item.path} item={item} isCollapsed={isCollapsed} />
          ))}
        </div>
      </nav>

      <div className="sidebar-footer">
        <button className="nav-link text-danger logout-btn" title={isCollapsed ? "Log Out" : ""} onClick={logout}>
          <LogOut size={20} className="nav-icon" />
          <AnimatePresence>
            {!isCollapsed && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                style={{ whiteSpace: 'nowrap', overflow: 'hidden', marginLeft: '16px' }}
              >
                Log Out
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </motion.aside>
  );
}
