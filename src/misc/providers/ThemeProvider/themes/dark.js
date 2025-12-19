const commonColors = {
  text: {
    primary: '#e2e8f0',
    primaryContrast: '#ffffff',
    primaryHeader: '#cbd5e1',
    secondary: '#94a3b8',
    secondaryHeader: '#94a3b8',
    tertiary: '#3b82f6',
    tertiaryHeader: '#60a5fa',
    error: '#f87171',
    info: '#3b82f6',
    success: '#22c55e',
    warning: '#f59e0b',
  },
  background: {
    primary: '#0f172a',
    primaryHeader: '#020617',
    secondary: '#1e293b',
    secondaryHeader: '#0f172a',
    tertiary: '#334155',
    tertiaryHeader: '#1e293b',
    edit: '#1e3a8a',
    error: 'rgba(239, 68, 68, 0.15)',
    info: '#1e3a8a',
    success: '#14532d',
    warning: '#78350f',
  },
};
const theme = {
  button: {
    borderRadius: '10px',
    color: {
      header: {
        background: commonColors.background.primaryHeader,
        backgroundDisabled: 'rgba(255, 255, 255, 0.08)',
        backgroundHovered: 'rgba(255, 255, 255, 0.12)',
        text: commonColors.text.primaryHeader,
      },
      primary: {
        background: '#3b82f6',
        backgroundDisabled: '#1e293b',
        backgroundHovered: '#2563eb',
        text: commonColors.text.primaryContrast,
      },
      secondary: {
        background: 'transparent',
        backgroundDisabled: 'rgba(255, 255, 255, 0.04)',
        backgroundHovered: 'rgba(59, 130, 246, 0.12)',
        text: commonColors.text.primary,
        border: '1px solid rgba(148, 163, 184, 0.2)',
      },
    },
    shadow: {
      primary: '0 4px 16px rgba(59, 130, 246, 0.3), 0 0 0 1px rgba(59, 130, 246, 0.1)',
      primaryHover: '0 4px 16px rgba(59, 130, 246, 0.25), 0 0 0 1px rgba(59, 130, 246, 0.12)',
    },
  },
  card: {
    borderRadius: '16px',
    color: {
      background: {
        edit: commonColors.background.edit,
        error: commonColors.background.error,
        info: commonColors.background.info,
        paper: commonColors.background.secondary,
        success: commonColors.background.success,
        warning: commonColors.background.warning,
      },
      border: 'rgba(148, 163, 184, 0.15)',
    },
    shadow: {
      default: '0 4px 20px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(148, 163, 184, 0.1)',
      hover: '0 8px 32px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(148, 163, 184, 0.15)',
    },
  },
  circularProgress: {
    color: '#3b82f6',
  },
  colors: commonColors,
  header: {
    color: {
      background: commonColors.background.primaryHeader,
      text: {
        primary: commonColors.text.primaryHeader,
        secondary: commonColors.text.secondaryHeader,
      },
    },
    height: 48,
  },
  hover: {
    background: 'rgba(37, 99, 235, 0.08)',
    backgroundLight: 'rgba(37, 99, 235, 0.15)',
    selected: {
      background: 'rgba(37, 99, 235, 0.12)',
    },
  },
  icon: {
    color: {
      default: commonColors.text.tertiary,
      header: commonColors.text.tertiaryHeader,
      error: commonColors.text.error,
      success: commonColors.text.success,
      warning: commonColors.text.warning,
      info: commonColors.text.info,
    },
  },
  iconButton: {
    border: {
      color: 'rgba(255, 255, 255, 0.5)',
    },
  },
  input: {
    color: {
      header: {
        border: '',
        placeholder: '',
        text: {
          primary: '',
          secondary: '',
        },
      },
      primary: {
        border: 'rgba(148, 163, 184, 0.2)',
        placeholder: '#64748b',
        text: {
          primary: commonColors.text.primary,
          secondary: commonColors.text.secondary,
        },
      },
    }
  },
  link: {
    color: '#60a5fa',
  },
  loading: {
    background: '#2d2d2d',
  },
  menu: {
    color: {
      header: {
        background: commonColors.background.secondary,
      },
      primary: {
        background: commonColors.background.secondary,
      },
    }
  },
  menuItem: {
    color: {
      header: {
        backgroundHovered: 'rgba(37, 99, 235, 0.1)',
        backgroundSelected: 'rgba(37, 99, 235, 0.15)',
      },
      primary: {
        backgroundHovered: 'rgba(37, 99, 235, 0.1)',
        backgroundSelected: 'rgba(37, 99, 235, 0.15)',
      },
    }
  },
  pageContainer: {
    border: 'rgba(148, 163, 184, 0.15)',
    color: {
      background: commonColors.background.primary,
      text: {
        primary: commonColors.text.primary,
        secondary: commonColors.text.secondary,
      },
    },
    content: {
      color: {
        background: commonColors.background.secondary,
      },
      width: 1200,
    },
  },
  sideBar: {
    background: commonColors.background.secondary,
    border: 'rgba(148, 163, 184, 0.15)',
    width: 240,
  },
  spacing: (x = 1) => x * 8,
  typography: {
    color: {
      error: commonColors.text.error,
      info: commonColors.text.info,
      primary: commonColors.text.primary,
      secondary: commonColors.text.secondary,
      tertiary: commonColors.text.tertiary,
      success: commonColors.text.success,
      warning: commonColors.text.warning,
    },
    variants: {
      caption: {
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        fontSize: '12px',
        fontWeight: 400,
        letterSpacing: '0.01em',
        lineHeight: 1.6,
      },
      default: {
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        fontSize: '14px',
        fontWeight: 400,
        letterSpacing: '0.01em',
        lineHeight: 1.6,
      },
      subtitle: {
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        fontSize: '16px',
        fontWeight: 500,
        letterSpacing: '0em',
        lineHeight: 1.5,
      },
      title: {
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        fontSize: '28px',
        fontWeight: 700,
        letterSpacing: '-0.02em',
        lineHeight: 1.3,
      },
    },
  },
};

export default theme;
