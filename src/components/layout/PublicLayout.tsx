import React, { ReactNode } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { ROUTES } from '@/routes/paths';
import { authService } from '@/services/authService';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export interface PublicLayoutProps {
  children?: ReactNode;
}

function getDashboardRoute(role: string): string {
  if (role === 'admin') return ROUTES.ADMIN.DASHBOARD;
  if (role === 'engineer') return ROUTES.ENGINEER.DASHBOARD;
  return ROUTES.CUSTOMER.DASHBOARD;
}

/**
 * Public Layout Shell
 * Provides standard header, main content boundary, accessibility skip link,
 * and footer for all public-facing pages.
 * Authenticated users/admins stay locked inside their dashboard until they sign out.
 */
export const PublicLayout: React.FC<PublicLayoutProps> = ({ children }) => {
  const currentUser = authService.getCurrentUser();
  if (currentUser) {
    return <Navigate to={getDashboardRoute(currentUser.role)} replace />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-amber-100 selection:text-amber-900">
      {/* Accessibility: Skip to main content for screen readers and keyboard navigation */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Main Navigation Header */}
      <Navbar />

      {/* Main Content Area */}
      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 w-full focus:outline-hidden"
      >
        {children || <Outlet />}
      </main>

      {/* Primary Footer */}
      <Footer />
    </div>
  );
};
