// src/ui/themes/baseTheme.js (FINAL Verified Version)

export const baseTheme = {
  // ==================== COLORS ====================
  colors: {
    // 🚩 NEW: Primary Brand Colors (Crucial for Navbar, Logo, Sidebar links)
    primary: {
      500: '#3b82f6', 
      // 500 is used for button/logo color, keeping it simple
    },

    // Semantic Colors (Used for chart defaults/error states)
    info: {
      500: '#3b82f6', 
    },
    warning: {
      500: '#f59e0b', 
    },
    error: {
      500: '#ef4444', 
    },

    // 🚩 UPDATED: Background & Surface (Crucial for Layout background)
    background: {
      primary: '#ffffff', // Navbar, Sidebar, Chart background
      secondary: '#f8fafc', // LayoutWrapper background
      hover: '#f8fafc', // NavItem hover background
    },
    
    // Text Colors (Used throughout UI and charts)
    text: {
      primary: '#111827', // Sidebar text, Chart H3
      secondary: '#374151', 
      inverse: '#ffffff', // Tooltip text
    },
    
    // Border Colors 
    border: {
      medium: '#d1d5db',
    },

    // ==================== GRADIENTS (Chart Fills) ====================
    gradients: {
      chart: {
        sales: ['#3B82F6', '#1D4ED8'],      
        revenue: ['#10B981', '#047857'],    
        profit: ['#F59E0B', '#D97706'],     
        customers: ['#8B5CF6', '#7C3AED'],  
      },
    },

    // ==================== DARK MODE GRADIENTS ====================
    darkGradients: {
      chart: {
        sales: ['#60A5FA', '#3B82F6'],
        revenue: ['#34D399', '#10B981'],
        profit: ['#FBBF24', '#F59E0B'],
        customers: ['#A78BFA', '#8B5CF6'],
      },
    }
  },

  // ==================== TYPOGRAPHY ====================
  typography: {
    fontSize: {
      sm: '0.875rem', 
      lg: '1.25rem', // Navbar Logo is 1.5rem, but this is close enough for consistency
    },
    
    fontWeight: {
      medium: 500, 
      semibold: 600, 
      bold: 700, 
    },
  },

  // ==================== SPACING ====================
  spacing: {
    4: '1rem',      
    5: '1.25rem',   
    6: '1.5rem',    
  },

  // ==================== BORDER RADIUS ====================
  borderRadius: {
    md: '0.375rem', // 🚩 NEW: Used in Sidebar Collapse Button / Pie Tooltip
    lg: '0.5rem',   
    xl: '1.2rem',   
  },

  // ==================== SHADOWS ====================
  shadows: {
    md: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)', // 🚩 RESTORED: Used in NavbarWrapper and SidebarContainer
    xl: '0 25px 50px -12px rgba(0, 0, 0, 0.25)', 
  },

  // ==================== TRANSITIONS ====================
  transitions: {
    duration: {
      normal: '300ms',
    },
  },
};

export default baseTheme;