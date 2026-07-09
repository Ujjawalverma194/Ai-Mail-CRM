import React, { Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import AuthLayout from '../layouts/AuthLayout/AuthLayout';
import DashboardLayout from '../layouts/DashboardLayout/DashboardLayout';

// Route Wrappers
import PublicRoute from './PublicRoute';
import ProtectedRoute from './ProtectedRoute';
import RoleBasedRoute from './RoleBasedRoute';

// Components
import GlobalLoader from '../components/global/GlobalLoader';

// Configuration
import { publicRoutes, protectedRoutes } from './routeConfig';

// Mock Pages for Fallbacks
const UnauthorizedPage = () => (
  <div style={{ padding: '24px', textAlign: 'center' }}>
    <h2>403 - Unauthorized</h2>
    <p>You do not have permission to view this page.</p>
  </div>
);

const NotFoundPage = () => (
  <div style={{ padding: '24px', textAlign: 'center' }}>
    <h2>404 - Page Not Found</h2>
    <p>The route you requested does not exist.</p>
  </div>
);

export default function AppRoutes() {
  return (
    <Suspense fallback={<GlobalLoader />}>
      <Routes>
        
        {/* ============================== */}
        {/* PUBLIC ROUTES (Auth Layout)    */}
        {/* ============================== */}
        <Route element={<AuthLayout />}>
          {/* restricted=true means logged in users cannot access these pages (they get sent to dashboard) */}
          <Route element={<PublicRoute restricted={true} />}>
            {publicRoutes.map(({ path, element }) => (
              <Route key={path} path={path} element={element} />
            ))}
          </Route>
        </Route>

        {/* ============================== */}
        {/* PROTECTED ROUTES (Dashboard Layout) */}
        {/* ============================== */}
        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            {protectedRoutes.map(({ path, element, roles, children }) => (
              /* If the route requires specific roles, wrap it in RoleBasedRoute */
              roles ? (
                <Route key={path} element={<RoleBasedRoute allowedRoles={roles} />}>
                  {children ? (
                    <Route path={path} element={element}>
                      {children.map(child => (
                        <Route key={child.path} path={child.path} element={child.element} />
                      ))}
                    </Route>
                  ) : (
                    <Route path={path} element={element} />
                  )}
                </Route>
              ) : (
                children ? (
                  <Route key={path} path={path} element={element}>
                    {children.map(child => (
                      <Route key={child.path} path={child.path} element={child.element} />
                    ))}
                  </Route>
                ) : (
                  <Route key={path} path={path} element={element} />
                )
              )
            ))}
          </Route>
        </Route>

        {/* ============================== */}
        {/* FALLBACK & REDIRECT ROUTES     */}
        {/* ============================== */}
        {/* Default Root Redirect to Dashboard */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        
        {/* Unauthorized access fallback */}
        <Route element={<DashboardLayout />}>
          <Route path="/unauthorized" element={<UnauthorizedPage />} />
        </Route>

        {/* 404 Catch All */}
        <Route path="*" element={<NotFoundPage />} />

      </Routes>
    </Suspense>
  );
}