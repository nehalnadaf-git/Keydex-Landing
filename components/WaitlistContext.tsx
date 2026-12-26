'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import { WaitlistModal } from './WaitlistModal';

interface WaitlistContextValue {
  openWaitlist: (platform?: 'ios' | 'android') => void;
}

const WaitlistContext = createContext<WaitlistContextValue>({
  openWaitlist: () => {},
});

export function WaitlistProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [platform, setPlatform] = useState<'ios' | 'android'>('ios');

  const openWaitlist = useCallback((nextPlatform?: 'ios' | 'android') => {
    if (nextPlatform) setPlatform(nextPlatform);
    setIsOpen(true);
  }, []);

  const closeWaitlist = useCallback(() => setIsOpen(false), []);

  return (
    <WaitlistContext.Provider value={{ openWaitlist }}>
      {children}
      <WaitlistModal
        isOpen={isOpen}
        onClose={closeWaitlist}
        defaultPlatform={platform}
      />
    </WaitlistContext.Provider>
  );
}

export function useWaitlist() {
  return useContext(WaitlistContext);
}
