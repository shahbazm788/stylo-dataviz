// src/ui/themes/baseTheme.js

export const baseTheme = {
  // ==================== COLORS ====================
  colors: {
    // Primary Brand Colors
    primary: {
      50: '#f0f9ff',
      100: '#e0f2fe', 
      200: '#bae6fd',
      300: '#7dd3fc',
      400: '#38bdf8',
      500: '#0ea5e9',
      600: '#0284c7',
      700: '#0369a1',
      800: '#075985',
      900: '#0c4a6e'
    },
    
    // Secondary Colors
    secondary: {
      50: '#f0fdf4',
      100: '#dcfce7',
      200: '#bbf7d0',
      300: '#86efac',
      400: '#4ade80',
      500: '#22c55e',
      600: '#16a34a',
      700: '#15803d',
      800: '#166534',
      900: '#14532d'
    },
    
    // Neutral Colors
    gray: {
      50: '#f9fafb',
      100: '#f3f4f6',
      200: '#e5e7eb',
      300: '#d1d5db',
      400: '#9ca3af',
      500: '#6b7280',
      600: '#4b5563',
      700: '#374151',
      800: '#1f2937',
      900: '#111827'
    },
    green: {
      50: '#f0fdf4',
      100: '#dcfce7',
      200: '#bbf7d0',
      300: '#86efac',
      400: '#4ade80',
      500: '#22c55e',
      600: '#16a34a',
      700: '#15803d',
      800: '#166534',
      900: '#14532d'
    },
    
    // Semantic Colors
    success: {
      50: '#f0fdf4',
      500: '#10b981',
      600: '#059669',
      700: '#047857'
    },
    warning: {
      50: '#fffbeb',
      500: '#f59e0b',
      600: '#d97706',
      700: '#b45309'
    },
    error: {
      50: '#fef2f2',
      500: '#ef4444',
      600: '#dc2626',
      700: '#b91c1c'
    },
    info: {
      50: '#eff6ff',
      500: '#3b82f6',
      600: '#2563eb',
      700: '#1d4ed8'
    },
    
    // Background & Surface
    background: {
      primary: '#ffffff',
      secondary: '#f8fafc',
      tertiary: '#f1f5f9',
      hover: '#f8fafc'
    },
    
    // Text Colors
    text: {
      primary: '#111827',
      secondary: '#374151',
      tertiary: '#6b7280',
      inverse: '#ffffff',
      disabled: '#9ca3af'
    },
    
    // Border Colors
    border: {
      light: '#e5e7eb',
      medium: '#d1d5db',
      strong: '#9ca3af'
    },
    
    // Status Colors
    status: {
      active: '#10b981',
      inactive: '#6b7280',
      pending: '#f59e0b',
      draft: '#9ca3af'
    },
    active: {
      bg: "rgba(0, 123, 255, 0.15)",
      text: "#007bff",
    },

    // ==================== GRADIENTS ====================
    gradients: {
      // Blue Gradients
      blue: {
        primary: ['#3B82F6', '#2563EB'],
        light: ['#60A5FA', '#3B82F6'],
        dark: ['#1D4ED8', '#1E40AF'],
        ocean: ['#06B6D4', '#3B82F6'],
        sky: ['#0EA5E9', '#0369A1']
      },
      
      // Green Gradients
      green: {
        primary: ['#10B981', '#047857'],
        light: ['#34D399', '#10B981'],
        dark: ['#059669', '#065F46'],
        emerald: ['#10B981', '#064E3B'],
        forest: ['#22C55E', '#15803D']
      },
      
      // Red Gradients
      red: {
        primary: ['#EF4444', '#991B1B'],
        light: ['#F87171', '#EF4444'],
        dark: ['#DC2626', '#7F1D1D'],
        rose: ['#FB7185', '#E11D48'],
        crimson: ['#EF4444', '#B91C1C']
      },
      
      // Orange/Yellow Gradients
      orange: {
        primary: ['#F59E0B', '#B45309'],
        light: ['#FBBF24', '#F59E0B'],
        dark: ['#D97706', '#92400E'],
        amber: ['#F59E0B', '#D97706'],
        sunset: ['#F97316', '#EA580C']
      },
      
      // Purple Gradients
      purple: {
        primary: ['#8B5CF6', '#6D28D9'],
        light: ['#A78BFA', '#8B5CF6'],
        dark: ['#7C3AED', '#5B21B6'],
        violet: ['#8B5CF6', '#7C3AED'],
        lavender: ['#A855F7', '#9333EA']
      },
      
      // Teal/Cyan Gradients
      teal: {
        primary: ['#14B8A6', '#0F766E'],
        light: ['#2DD4BF', '#14B8A6'],
        dark: ['#0D9488', '#115E59'],
        cyan: ['#06B6D4', '#0E7490'],
        aqua: ['#22D3EE', '#0891B2']
      },
      
      // Pink Gradients
      pink: {
        primary: ['#EC4899', '#BE185D'],
        light: ['#F472B6', '#EC4899'],
        dark: ['#DB2777', '#9D174D'],
        fuchsia: ['#D946EF', '#A21CAF'],
        rose: ['#FB7185', '#E11D48']
      },
      
      // Special Chart Gradients
      chart: {
        sales: ['#3B82F6', '#1D4ED8'],
        revenue: ['#10B981', '#047857'],
        profit: ['#F59E0B', '#D97706'],
        customers: ['#8B5CF6', '#7C3AED'],
        satisfaction: ['#EC4899', '#BE185D'],
        target: ['#6B7280', '#374151']
      },
      
      // UI Component Gradients
      ui: {
        primary: ['#0EA5E9', '#0369A1'],
        success: ['#10B981', '#047857'],
        warning: ['#F59E0B', '#D97706'],
        error: ['#EF4444', '#DC2626'],
        info: ['#3B82F6', '#2563EB']
      },
      
      // Background Gradients
      background: {
        light: ['#F8FAFC', '#F1F5F9'],
        dark: ['#1F2937', '#111827'],
        premium: ['#667EEA', '#764BA2'],
        sunset: ['#FD746C', '#FF9068'],
        ocean: ['#4FACFE', '#00F2FE']
      }
    },

    // ==================== DARK MODE GRADIENTS ====================
    darkGradients: {
      // Blue Gradients for Dark Mode
      blue: {
        primary: ['#60A5FA', '#3B82F6'],
        light: ['#93C5FD', '#60A5FA'],
        dark: ['#3B82F6', '#1D4ED8'],
        ocean: ['#22D3EE', '#3B82F6'],
        sky: ['#38BDF8', '#0EA5E9']
      },
      
      // Green Gradients for Dark Mode
      green: {
        primary: ['#34D399', '#10B981'],
        light: ['#6EE7B7', '#34D399'],
        dark: ['#10B981', '#059669'],
        emerald: ['#34D399', '#064E3B'],
        forest: ['#4ADE80', '#16A34A']
      },
      
      // Red Gradients for Dark Mode
      red: {
        primary: ['#F87171', '#EF4444'],
        light: ['#FCA5A5', '#F87171'],
        dark: ['#EF4444', '#DC2626'],
        rose: ['#FDA4AF', '#FB7185'],
        crimson: ['#F87171', '#DC2626']
      },
      
      // Orange/Yellow Gradients for Dark Mode
      orange: {
        primary: ['#FBBF24', '#F59E0B'],
        light: ['#FCD34D', '#FBBF24'],
        dark: ['#F59E0B', '#D97706'],
        amber: ['#FBBF24', '#F59E0B'],
        sunset: ['#FB923C', '#F97316']
      },
      
      // Purple Gradients for Dark Mode
      purple: {
        primary: ['#A78BFA', '#8B5CF6'],
        light: ['#C4B5FD', '#A78BFA'],
        dark: ['#8B5CF6', '#7C3AED'],
        violet: ['#A78BFA', '#8B5CF6'],
        lavender: ['#C084FC', '#A855F7']
      },
      
      // Teal/Cyan Gradients for Dark Mode
      teal: {
        primary: ['#2DD4BF', '#14B8A6'],
        light: ['#5EEAD4', '#2DD4BF'],
        dark: ['#14B8A6', '#0D9488'],
        cyan: ['#22D3EE', '#06B6D4'],
        aqua: ['#67E8F9', '#22D3EE']
      },
      
      // Pink Gradients for Dark Mode
      pink: {
        primary: ['#F472B6', '#EC4899'],
        light: ['#F9A8D4', '#F472B6'],
        dark: ['#EC4899', '#DB2777'],
        fuchsia: ['#E879F9', '#D946EF'],
        rose: ['#FDA4AF', '#FB7185']
      },
      
      // Special Chart Gradients for Dark Mode
      chart: {
        sales: ['#60A5FA', '#3B82F6'],
        revenue: ['#34D399', '#10B981'],
        profit: ['#FBBF24', '#F59E0B'],
        customers: ['#A78BFA', '#8B5CF6'],
        satisfaction: ['#F472B6', '#EC4899'],
        target: ['#9CA3AF', '#6B7280']
      },
      
      // UI Component Gradients for Dark Mode
      ui: {
        primary: ['#38BDF8', '#0EA5E9'],
        success: ['#34D399', '#10B981'],
        warning: ['#FBBF24', '#F59E0B'],
        error: ['#F87171', '#EF4444'],
        info: ['#60A5FA', '#3B82F6']
      },
      
      // Background Gradients for Dark Mode
      background: {
        light: ['#374151', '#4B5563'],
        dark: ['#111827', '#1F2937'],
        premium: ['#7E69AB', '#5A4B8C'],
        sunset: ['#FF9A8B', '#FD746C'],
        ocean: ['#6A93CB', '#4FACFE']
      }
    }
  },

  // ==================== TYPOGRAPHY ====================
  typography: {
    fontFamily: {
      heading: '"Inter", "Segoe UI", -apple-system, sans-serif',
      body: '"Inter", "Segoe UI", -apple-system, sans-serif',
      mono: '"Fira Code", "Courier New", monospace'
    },
    
    fontSize: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem',
      '5xl': '3rem',
      '6xl': '3.75rem'
    },
    
    fontWeight: {
      light: 300,
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
      extrabold: 800
    },
    
    lineHeight: {
      none: 1,
      tight: 1.25,
      normal: 1.5,
      relaxed: 1.75,
      loose: 2
    },
    
    letterSpacing: {
      tighter: '-0.05em',
      tight: '-0.025em',
      normal: '0',
      wide: '0.025em',
      wider: '0.05em',
      widest: '0.1em'
    }
  },

  // ==================== SPACING ====================
  spacing: {
    px: '1px',
    0: '0',
    0.5: '0.125rem',
    1: '0.25rem',
    1.5: '0.375rem',
    2: '0.5rem',
    2.5: '0.625rem',
    3: '0.75rem',
    3.5: '0.875rem',
    4: '1rem',
    5: '1.25rem',
    6: '1.5rem',
    7: '1.75rem',
    8: '2rem',
    9: '2.25rem',
    10: '2.5rem',
    11: '2.75rem',
    12: '3rem',
    14: '3.5rem',
    16: '4rem',
    20: '5rem',
    24: '6rem',
    28: '7rem',
    32: '8rem',
    36: '9rem',
    40: '10rem',
    44: '11rem',
    48: '12rem',
    52: '13rem',
    56: '14rem',
    60: '15rem',
    64: '16rem',
    72: '18rem',
    80: '20rem',
    96: '24rem'
  },

  // ==================== BORDER RADIUS ====================
  borderRadius: {
    none: '0',
    sm: '0.125rem',
    base: '0.25rem',
    md: '0.375rem',
    lg: '0.5rem',
    xl: '0.75rem',
    '2xl': '1rem',
    '3xl': '1.5rem',
    full: '9999px'
  },

  // ==================== SHADOWS ====================
  shadows: {
    none: 'none',
    xs: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    sm: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
    base: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    md: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    lg: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    xl: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '2xl': '0 50px 100px -20px rgba(0, 0, 0, 0.25)',
    inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
    outline: '0 0 0 3px rgba(59, 130, 246, 0.5)'
  },

  // ==================== BREAKPOINTS ====================
  breakpoints: {
    xs: '480px',
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px'
  },

  // ==================== Z-INDEX ====================
  zIndex: {
    hide: -1,
    auto: 'auto',
    base: 0,
    docked: 10,
    dropdown: 1000,
    sticky: 1100,
    banner: 1200,
    overlay: 1300,
    modal: 1400,
    popover: 1500,
    skipLink: 1600,
    toast: 1700,
    tooltip: 1800
  },

  // ==================== SIZES ====================
  sizes: {
    container: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px'
    },
    header: {
      height: '64px'
    },
    sidebar: {
      width: '280px',
      collapsed: '80px'
    },
    input: {
      height: {
        sm: '32px',
        md: '40px',
        lg: '48px'
      }
    },
    button: {
      height: {
        sm: '32px',
        md: '40px',
        lg: '48px'
      },
      padding: {
        sm: '0.5rem 1rem',
        md: '0.75rem 1.5rem',
        lg: '1rem 2rem'
      }
    }
  },

  // ==================== TRANSITIONS ====================
  transitions: {
    duration: {
      fast: '150ms',
      normal: '300ms',
      slow: '500ms'
    },
    timing: {
      ease: 'ease',
      easeIn: 'ease-in',
      easeOut: 'ease-out',
      easeInOut: 'ease-in-out'
    }
  },

  // ==================== OPACITY ====================
  opacity: {
    0: '0',
    25: '0.25',
    50: '0.5',
    75: '0.75',
    100: '1'
  }
};

export default baseTheme;