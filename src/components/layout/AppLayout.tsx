import React, { ReactNode } from 'react';
import { Outlet, Link, useLocation, useNavigate, Navigate } from 'react-router-dom';
import { ROUTES } from '@/routes/paths';
import { Container } from '@/components/common/Container';
import { LanguageSelector } from '@/components/common/LanguageSelector';
import { useLanguage } from '@/context/LanguageContext';
import { authService } from '@/services/authService';
import {
  Wrench,
  Shield,
  ShieldCheck,
  User,
  LogOut,
  LayoutDashboard,
  FilePlus,
  Clock,
  UserCheck,
} from 'lucide-react';

function getDashboardRouteForRole(role: string): string {
  if (role === 'admin') return ROUTES.ADMIN.DASHBOARD;
  if (role === 'engineer') return ROUTES.ENGINEER.DASHBOARD;
  return ROUTES.CUSTOMER.DASHBOARD;
}

export interface AppLayoutProps {
  children?: ReactNode;
  portalName?: string;
}

/**
 * App Layout Shell
 * Structural layout for authenticated and operational application modules
 * (Customer Portal, Field Engineer Desk, Admin Operations).
 */
export const AppLayout: React.FC<AppLayoutProps> = ({
  children,
  portalName,
}) => {
  const currentUser = authService.getCurrentUser();
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useLanguage();

  const handleLogout = () => {
    authService.logout();
    navigate(ROUTES.AUTH.LOGIN, { replace: true });
  };

  const isCustomerPortal = location.pathname.startsWith('/customer');
  const isAdminPortal = location.pathname.startsWith('/admin');
  const isEngineerPortal = location.pathname.startsWith('/engineer');

  // Enforce authentication: Visitors must sign in before accessing portal dashboards
  if (!currentUser) {
    return <Navigate to={ROUTES.AUTH.LOGIN} replace />;
  }

  // Enforce strict role isolation so logged-in users/admins remain inside their own dashboard until logout
  if (isAdminPortal && currentUser.role !== 'admin') {
    return <Navigate to={getDashboardRouteForRole(currentUser.role)} replace />;
  }

  if (isEngineerPortal && currentUser.role !== 'engineer' && currentUser.role !== 'admin') {
    return <Navigate to={getDashboardRouteForRole(currentUser.role)} replace />;
  }

  if (isCustomerPortal && currentUser.role !== 'user') {
    return <Navigate to={getDashboardRouteForRole(currentUser.role)} replace />;
  }

  const dashboardHome = getDashboardRouteForRole(currentUser.role);

  const defaultPortalName = isAdminPortal
    ? t('admin.portal_name')
    : isEngineerPortal
    ? 'Field Engineer Service Terminal'
    : t('customer.dashboard_title');
  const displayPortalName = portalName || defaultPortalName;

  const customerNavLinks = [
    { label: t('customer.total_requests'), path: ROUTES.CUSTOMER.DASHBOARD, icon: <LayoutDashboard className="w-3.5 h-3.5" /> },
    { label: t('request.title'), path: ROUTES.CUSTOMER.SERVICE_REQUEST, icon: <FilePlus className="w-3.5 h-3.5" /> },
    { label: t('customer.active_requests'), path: ROUTES.CUSTOMER.REQUESTS, icon: <Clock className="w-3.5 h-3.5" /> },
    { label: 'Profile', path: ROUTES.CUSTOMER.PROFILE, icon: <UserCheck className="w-3.5 h-3.5" /> },
  ];

  const engineerNavLinks = [
    { label: 'Operations Terminal', path: ROUTES.ENGINEER.DASHBOARD, icon: <LayoutDashboard className="w-3.5 h-3.5" /> },
    { label: 'Assigned Service Requests', path: ROUTES.ENGINEER.REQUESTS, icon: <Wrench className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 text-slate-900">
      {/* Top Application Bar */}
      <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-40 w-full">
        {/* Full-Width Continuous Marquee Announcement Ticker (Matches Public Navbar) */}
        <div className="w-full bg-gradient-to-r from-[#061329] via-[#0b2247] to-[#061329] text-blue-100 text-xs py-1.5 border-b border-blue-900/50 overflow-hidden select-none">
          <div className="w-full overflow-hidden marquee-mask">
            <div className="animate-marquee-ltr flex items-center whitespace-nowrap">
              {/* Block 1 */}
              <div className="flex items-center shrink-0">
                {[1, 2, 3, 4, 5, 6].map((idx) => (
                  <span key={`app-mq1-${idx}`} className="inline-flex items-center gap-2 mx-6 text-xs">
                    <ShieldCheck className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
                    <span className="font-extrabold text-amber-400 tracking-wider">
                      {t('company.name').toUpperCase()}
                    </span>
                    <span className="text-amber-500/80 font-bold px-1">|</span>
                    <span className="font-semibold text-white tracking-wide">
                      {t('company.support_availability')}
                    </span>
                  </span>
                ))}
              </div>
              {/* Block 2 (identical duplicate for seamless 0-gap infinite loop) */}
              <div className="flex items-center shrink-0" aria-hidden="true">
                {[1, 2, 3, 4, 5, 6].map((idx) => (
                  <span key={`app-mq2-${idx}`} className="inline-flex items-center gap-2 mx-6 text-xs">
                    <ShieldCheck className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
                    <span className="font-extrabold text-amber-400 tracking-wider">
                      {t('company.name').toUpperCase()}
                    </span>
                    <span className="text-amber-500/80 font-bold px-1">|</span>
                    <span className="font-semibold text-white tracking-wide">
                      {t('company.support_availability')}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <Link
                to={dashboardHome}
                className="flex items-center gap-2 group text-white font-bold"
                title={displayPortalName}
              >
                <div className="h-9 w-9 rounded-lg bg-white p-0.5 flex items-center justify-center shrink-0 shadow-xs">
                  <img
                    src="/images/logo/logo.jpg"
                    alt="VPE Logo"
                    className="h-full w-full object-contain rounded"
                  />
                </div>
                <span className="tracking-tight text-sm sm:text-base">VPE INDUSTRIAL</span>
              </Link>
              <span className="text-slate-600">/</span>
              <span className="text-xs sm:text-sm font-medium text-amber-400 bg-amber-950/60 px-2.5 py-1 rounded border border-amber-800/60 flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5" />
                {displayPortalName}
              </span>
            </div>

            <div className="flex items-center gap-2.5 sm:gap-4">
              <LanguageSelector variant="dark" />
              {currentUser ? (
                <div className="flex items-center gap-2.5">
                  <div className="hidden sm:flex flex-col text-right">
                    <span className="text-xs font-semibold text-slate-200 leading-tight">
                      {currentUser.name}
                    </span>
                    <span className="text-[10px] text-amber-400 font-mono capitalize">
                      {currentUser.role === 'admin' ? 'Owner / Admin' : 'Customer'} • {currentUser.company || 'VPE'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex items-center gap-1 text-xs text-slate-400 hover:text-red-400 bg-slate-800 hover:bg-slate-700/80 px-2.5 py-1.5 rounded-md border border-slate-700 transition-colors cursor-pointer"
                    title="Sign out of portal session"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{t('nav.logout')}</span>
                  </button>
                </div>
              ) : (
                <Link
                  to={ROUTES.AUTH.LOGIN}
                  className="flex items-center gap-1 text-xs text-amber-400 hover:text-amber-300 bg-amber-950/60 px-2.5 py-1.5 rounded-md border border-amber-800 transition-colors"
                >
                  <User className="w-3.5 h-3.5" />
                  <span>Portal Login</span>
                </Link>
              )}
            </div>
          </div>

          {/* Subnavigation Bar for Customer Portal */}
          {isCustomerPortal && (
            <div className="border-t border-slate-800 py-1.5 flex items-center gap-1 overflow-x-auto scrollbar-none">
              {customerNavLinks.map((tab) => {
                const isActive = location.pathname === tab.path;
                return (
                  <Link
                    key={tab.path}
                    to={tab.path}
                    className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors ${
                      isActive
                        ? 'bg-amber-500 text-slate-950 font-bold'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </Link>
                );
              })}
            </div>
          )}

          {/* Subnavigation Bar for Field Engineer Terminal */}
          {isEngineerPortal && (
            <div className="border-t border-slate-800 py-1.5 flex items-center gap-1 overflow-x-auto scrollbar-none">
              {engineerNavLinks.map((tab) => {
                const isActive = location.pathname === tab.path;
                return (
                  <Link
                    key={tab.path}
                    to={tab.path}
                    className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors ${
                      isActive
                        ? 'bg-amber-500 text-slate-950 font-bold'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <main id="main-content" className="flex-1 py-8">
        <Container size="2xl">
          {children || <Outlet />}
        </Container>
      </main>

      {/* App Portal Footer */}
      <footer className="py-4 border-t border-slate-200 bg-white text-xs text-slate-500 text-center">
        <Container size="2xl">
          <p>
            Venkata Prasanna Enterprises • Industrial Service Management System Foundation
          </p>
        </Container>
      </footer>
    </div>
  );
};
