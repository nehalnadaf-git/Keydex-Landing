'use client';

import React from 'react';
import { useWaitlist } from './WaitlistContext';

interface WaitlistButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  platform?: 'ios' | 'android';
  children: React.ReactNode;
}

export function WaitlistButton({
  platform = 'ios',
  children,
  onClick,
  ...props
}: WaitlistButtonProps) {
  const { openWaitlist } = useWaitlist();

  return (
    <button
      type="button"
      onClick={(e) => {
        onClick?.(e);
        openWaitlist(platform);
      }}
      {...props}
    >
      {children}
    </button>
  );
}
