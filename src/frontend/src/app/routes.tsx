import { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { Spin } from 'antd';
import MainLayout from '../shared/components/layout/MainLayout';
import { useAuthStore } from '../shared/stores/authStore';
import { ROUTES } from '../shared/constants/routes';

const LazyLoad = ({ children }: { children: React.ReactNode }) => (
  <Suspense
    fallback={
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <Spin size="large" />
      </div>
    }
  >
    {children}
  </Suspense>
);

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const isLoading = useAuthStore((s) => s.isLoading);

  if (isLoading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <Spin size="large" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  return <>{children}</>;
};

const LoginPage = lazy(() => import('../features/auth/components/LoginPage'));
const DashboardPage = lazy(() => import('../features/dashboard/DashboardPage'));
const BranchList = lazy(() => import('../features/branches/components/BranchList'));
const DepartmentList = lazy(() => import('../features/departments/components/DepartmentList'));
const PositionList = lazy(() => import('../features/positions/components/PositionList'));

const router = createBrowserRouter([
  {
    path: ROUTES.LOGIN,
    element: (
      <LazyLoad>
        <LoginPage />
      </LazyLoad>
    ),
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <MainLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to={ROUTES.DASHBOARD} replace />,
      },
      {
        path: 'dashboard',
        element: (
          <LazyLoad>
            <DashboardPage />
          </LazyLoad>
        ),
      },
      {
        path: 'branches',
        element: (
          <LazyLoad>
            <BranchList />
          </LazyLoad>
        ),
      },
      {
        path: 'departments',
        element: (
          <LazyLoad>
            <DepartmentList />
          </LazyLoad>
        ),
      },
      {
        path: 'positions',
        element: (
          <LazyLoad>
            <PositionList />
          </LazyLoad>
        ),
      },
    ],
  },
]);

export default router;
