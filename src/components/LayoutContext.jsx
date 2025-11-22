// LayoutContext.js
import React, { createContext, useContext, useState } from 'react';

// 1. Context بنائیں
const LayoutContext = createContext();

// 2. Custom Hook بنائیں
export const useLayout = () => useContext(LayoutContext);

// 3. Provider بنائیں
export const LayoutProvider = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setIsSidebarOpen(prev => !prev);
  };

  const value = {
    isSidebarOpen,
    toggleSidebar,
  };

  return (
    <LayoutContext.Provider value={value}>
      {children}
    </LayoutContext.Provider>
  );
};