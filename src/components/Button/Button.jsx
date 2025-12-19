import React from 'react';
import ButtonMUI from '@mui/material/Button';
import useTheme from 'misc/hooks/useTheme';
import CircularProgress from '../CircularProgress';

const colorVariants = {
  header: 'header',
  primary: 'primary',
  secondary: 'secondary',
};

const variants = {
  primary: 'primary',
  secondary: 'secondary',
  text: 'text',
};

const MUIVariantsToVariants = {
  [variants.primary]: 'contained',
  [variants.secondary]: 'outlined',
  [variants.text]: 'text',
};

function Button({
  children,
  colorVariant = colorVariants.primary,
  disabled,
  endIcon,
  isLoading = false,
  onClick,
  startIcon,
  variant = variants.secondary,
}) {
  const { theme } = useTheme();
  return (
    <ButtonMUI
      disabled={disabled || isLoading}
      endIcon={endIcon}
      onClick={onClick}
      startIcon={startIcon}
      sx={{
        '&.MuiButton-root': {
          background: theme.button.color[colorVariant].background,
          border: theme.button.color[colorVariant].border || 'none',
          borderColor: theme.button.color[colorVariant].borderColor || (theme.button.color[colorVariant].border ? '#e0e0e0' : theme.button.color[colorVariant].text),
          borderRadius: theme.button.borderRadius || '10px',
          boxShadow: colorVariant === 'primary' && !disabled && !isLoading ? theme.button.shadow?.primary : (colorVariant === 'secondary' ? '0 1px 3px rgba(0, 0, 0, 0.12)' : 'none'),
          color: theme.button.color[colorVariant].text,
          fontWeight: 600,
          fontSize: '14px',
          letterSpacing: '0.02em',
          minHeight: '44px',
          minWidth: '100px', 
          opacity: disabled && !isLoading ? '0.6' : '1',
          padding: '10px 24px',
          textTransform: 'none',
          transition: 'all 0.2s ease',
          position: 'relative',
          '&:hover': {
            background: theme.button.color[colorVariant].backgroundHovered,
            boxShadow: colorVariant === 'primary' && !disabled && !isLoading ? theme.button.shadow?.primaryHover : (colorVariant === 'secondary' ? '0 2px 6px rgba(37, 99, 235, 0.12)' : 'none'),
            borderColor: colorVariant === 'secondary' && !disabled && !isLoading ? '#3b82f6' : undefined,
          },
          '&:active': {
            boxShadow: colorVariant === 'primary' && !disabled && !isLoading ? theme.button.shadow?.primary : (colorVariant === 'secondary' ? '0 1px 3px rgba(0, 0, 0, 0.12)' : 'none'),
            transition: 'all 0.1s ease',
          },
          '&.Mui-disabled': {
            background: theme.button.color[colorVariant].backgroundDisabled,
            boxShadow: 'none',
            cursor: 'not-allowed',
          },
        },
      }}
      variant={MUIVariantsToVariants[variant]}
    >
      {isLoading ? (
        <CircularProgress size={16} />
      ) : (
        children
      )}
    </ButtonMUI>
  );
}

export default Button;
