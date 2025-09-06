// UIContext.tsx
"use client";
import React, { createContext, useContext, useState, ReactNode } from 'react';

interface UIContextProps {
  isOpenPolicy: boolean;
  togglePolicy: () => void;
}

const UIContext = createContext<UIContextProps | undefined>(undefined);

export function UIProvider({ children }: { children: ReactNode }) {
  const [isOpenPolicy, setIsOpenPolicy] = useState(false);

  const togglePolicy = () => setIsOpenPolicy(!isOpenPolicy);

  return (
    <UIContext.Provider value={{ isOpenPolicy, togglePolicy }}>
      {children}
    </UIContext.Provider>
  );
}

export function useUI() {
  const context = useContext(UIContext);
  if (!context) {
    throw new Error("useUI must be used within a UIProvider");
  }
  return context;
}
