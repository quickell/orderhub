import React, { useEffect, useState } from 'react';
import { createUseStyles } from 'react-jss';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import useTheme from 'misc/hooks/useTheme';

const getClasses = createUseStyles((theme) => ({
  snackbar: {
    zIndex: 1400,
  },
}));

const Toast = ({
  message,
  type = 'success',
  open,
  onClose,
  autoHideDuration = 3000,
}) => {
  const { theme } = useTheme();
  const classes = getClasses({ theme });
  const [isOpen, setIsOpen] = useState(open);

  useEffect(() => {
    setIsOpen(open);
  }, [open]);

  const handleClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setIsOpen(false);
    if (onClose) {
      onClose();
    }
  };

  if (!message) {
    return null;
  }

  return (
    <Snackbar
      anchorOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      autoHideDuration={autoHideDuration}
      className={classes.snackbar}
      onClose={handleClose}
      open={isOpen}
    >
      <Alert
        onClose={handleClose}
        severity={type}
        variant="filled"
      >
        {message}
      </Alert>
    </Snackbar>
  );
};

export default Toast;

