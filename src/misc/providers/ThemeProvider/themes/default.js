const commonColors = {
  text: {
    primary: '#0f172a',
    primaryContrast: '#ffffff',
    primaryHeader: '#ffffff',
    secondary: '#475569',
    secondaryHeader: '#64748b',
    tertiary: '#2563eb',
    tertiaryHeader: '#3b82f6',
    error: '#dc2626',
    info: '#2563eb',
    success: '#16a34a',
    warning: '#d97706',
  },
  background: {
    primary: '#f1f5f9',
    primaryHeader: '#0f172a',
    secondary: '#ffffff',
    secondaryHeader: '#1e293b',
    tertiary: '#e2e8f0',
    tertiaryHeader: '#f1f5f9',
    edit: '#eff6ff',
    error: 'rgba(239, 68, 68, 0.08)',
    info: '#eff6ff',
    success: '#f0fdf4',
    warning: '#fffbeb',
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
        text: '#ffffff',
      },
      primary: {
        background: '#3b82f6',
        backgroundDisabled: '#cbd5e1',
        backgroundHovered: '#2563eb',
        text: commonColors.text.primaryContrast,
      },
      secondary: {
        background: 'transparent',
        backgroundDisabled: 'rgba(0, 0, 0, 0.04)',
        backgroundHovered: 'rgba(59, 130, 246, 0.08)',
        text: commonColors.text.primary,
        border: '1px solid rgba(148, 163, 184, 0.3)',
        borderColor: 'rgba(148, 163, 184, 0.3)',
      },
    },
    shadow: {
      primary: '0 4px 16px rgba(59, 130, 246, 0.2), 0 0 0 1px rgba(59, 130, 246, 0.08)',
      primaryHover: '0 4px 16px rgba(59, 130, 246, 0.18), 0 0 0 1px rgba(59, 130, 246, 0.1)',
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
      border: 'rgba(148, 163, 184, 0.2)',
    },
    shadow: {
      default: '0 4px 20px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(148, 163, 184, 0.1)',
      hover: '0 8px 32px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba(148, 163, 184, 0.15)',
    },
  },
  circularProgress: {
    color: '#1192E8',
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
    background: 'rgba(37, 99, 235, 0.05)',
    backgroundLight: 'rgba(37, 99, 235, 0.15)',
    selected: {
      background: 'rgba(37, 99, 235, 0.10)',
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
        border: commonColors.text.tertiary,
        placeholder: commonColors.text.tertiary,
        text: {
          primary: commonColors.text.primary,
          secondary: commonColors.text.secondary,
        },
      },
    }
  },
  link: {
    color: '#2563eb',
  },
  loading: {
    background: '#FFFFFF',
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
        backgroundHovered: 'rgba(37, 99, 235, 0.05)',
        backgroundSelected: 'rgba(37, 99, 235, 0.1)',
      },
      primary: {
        backgroundHovered: 'rgba(37, 99, 235, 0.05)',
        backgroundSelected: 'rgba(37, 99, 235, 0.1)',
      },
    }
  },
  pageContainer: {
    border: 'rgba(148, 163, 184, 0.2)',
    color: {
      background: commonColors.background.primary,
      text: {
        primary: '#0f172a',
        secondary: '#475569',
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
    background: '#ffffff',
    border: 'rgba(148, 163, 184, 0.2)',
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
        lineHeight: 1.5,
      },
    },
  },
};

export default theme;
