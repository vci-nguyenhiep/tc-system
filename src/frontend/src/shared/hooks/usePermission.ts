import { useCallback } from 'react';
import { useAuthStore } from '../stores/authStore';

export const usePermission = () => {
  const user = useAuthStore((state) => state.user);

  const hasPermission = useCallback(
    (permission: string): boolean => {
      if (!user) return false;
      return user.permissions.includes(permission);
    },
    [user],
  );

  const hasAnyPermission = useCallback(
    (permissions: string[]): boolean => {
      if (!user) return false;
      return permissions.some((p) => user.permissions.includes(p));
    },
    [user],
  );

  const hasAllPermissions = useCallback(
    (permissions: string[]): boolean => {
      if (!user) return false;
      return permissions.every((p) => user.permissions.includes(p));
    },
    [user],
  );

  return { hasPermission, hasAnyPermission, hasAllPermissions };
};
