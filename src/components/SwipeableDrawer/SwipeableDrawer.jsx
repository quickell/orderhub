import React from 'react';
import SwipeableDrawerMUI from '@mui/material/SwipeableDrawer';
import useTheme from 'misc/hooks/useTheme';

const SwipeableDrawer = ({
  anchor = 'left',
  children,
  isOpened,
  onClose,
}) => {
  const { theme } = useTheme();
  return (
    <SwipeableDrawerMUI
      anchor={anchor}
      disableSwipeToOpen
      disableDiscovery
      disableBackdropTransition
      open={isOpened}
      onClose={onClose}
      onOpen={() => ({})}
      sx={{
        '& .MuiDrawer-paper': {
          background: theme.sideBar.background,
          width: theme.sideBar.width,
        },
      }}
    >
      {children}
    </SwipeableDrawerMUI>
  );
};

export default SwipeableDrawer;
