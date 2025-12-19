import React from 'react';
import DialogMui from '@mui/material/Dialog';
import useTheme from 'misc/hooks/useTheme';

const maxWidthVariants = {
  xs: 'xs',
  sm: 'sm',
  md: 'md',
  lg: 'lg',
  xl: 'xl',
};

const Dialog = ({
  children,
  fullScreen = false,
  onClose,
  open,
  maxWidth = maxWidthVariants.sm,
}) => {
  const { theme } = useTheme();
  return (
    <DialogMui
      fullScreen={fullScreen}
      fullWidth
      onClose={onClose}
      open={open}
      maxWidth={maxWidth}
      transitionDuration={{ enter: 225, exit: 195 }} 
      PaperProps={{
        sx: {
          borderRadius: '16px',
          background: theme.card.color.background.paper,
          boxShadow: theme.card.shadow.default,
          border: `1px solid ${theme.card.color.border}`,
          overflow: 'hidden',
        },
      }}
      BackdropProps={{
        sx: {
          backgroundColor: 'rgba(0, 0, 0, 0.6)',
          backdropFilter: 'blur(4px)',
          transition: 'opacity 195ms cubic-bezier(0.4, 0, 0.2, 1) 0ms', // Синхронизация с анимацией закрытия
        },
      }}
    >
      {children}
    </DialogMui>
  );
};

export default Dialog;
