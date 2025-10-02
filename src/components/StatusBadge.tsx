import React from 'react';
import { clsx } from 'clsx';

interface StatusBadgeProps {
  status: 'pending' | 'active' | 'completed' | 'error' | 'warning' | 'success';
  children: React.ReactNode;
}

export function StatusBadge({ status, children }: StatusBadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center px-2 py-1 rounded-md text-xs font-medium',
        {
          'bg-yellow-100 text-yellow-800': status === 'pending',
          'bg-blue-100 text-blue-800': status === 'active',
          'bg-green-100 text-green-800': status === 'completed' || status === 'success',
          'bg-red-100 text-red-800': status === 'error',
          'bg-orange-100 text-orange-800': status === 'warning',
        }
      )}
    >
      {children}
    </span>
  );
}