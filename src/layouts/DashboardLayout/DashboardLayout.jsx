import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import Footer from './Footer';
import './DashboardLayout.css';
import CommandPalette from '../../components/global/CommandPalette';
import NotificationDrawer from '../../components/global/NotificationDrawer';

export default function DashboardLayout() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="dashboard-layout">
      <Sidebar 
        isCollapsed={isSidebarCollapsed} 
        setIsCollapsed={setIsSidebarCollapsed}
        isMobileOpen={isMobileMenuOpen}
        setIsMobileOpen={setIsMobileMenuOpen}
      />
      
      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="sidebar-mobile-overlay"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <div className={"dashboard-main " + (isSidebarCollapsed ? "sidebar-collapsed" : "")}>
        <Navbar 
          onMenuClick={() => setIsMobileMenuOpen(true)}
        />
        
        <main className="dashboard-content">
          <Outlet />
        </main>
        
        <Footer />
      </div>
      
      <CommandPalette />
      <NotificationDrawer />
    </div>
  );
}
