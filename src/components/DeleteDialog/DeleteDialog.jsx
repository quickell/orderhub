import React from 'react';
import { useIntl } from 'react-intl';
import { createUseStyles } from 'react-jss';
import Dialog from '../Dialog';
import Button from '../Button';
import Typography from '../Typography';
import useTheme from 'misc/hooks/useTheme';

const getClasses = createUseStyles((theme) => ({
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: `${theme.spacing(2)}px`,
    padding: `${theme.spacing(3)}px`,
    minWidth: '300px',
  },
  message: {
    marginBottom: `${theme.spacing(0.5)}px`,
  },
  actions: {
    display: 'flex',
    gap: `${theme.spacing(1)}px`,
    justifyContent: 'flex-end',
    marginTop: `${theme.spacing(1)}px`,
    minHeight: '44px', 
  },
  error: {
    marginTop: `${theme.spacing(1)}px`,
  },
}));
const DeleteDialog = ({
  open,
  onClose,
  onConfirm,
  isLoading = false,
  errorMessage = null,
  entityName = 'entity',
}) => {
  const { formatMessage } = useIntl();
  const { theme } = useTheme();
  const classes = getClasses({ theme });

  return (
    <Dialog
      maxWidth="xs"
      onClose={onClose}
      open={open}
    >
      <div
        style={{
          background: theme.card.color.background.paper,
          borderRadius: '0px',
          border: `1px solid ${theme.card.color.border}`,
        }}
        className={classes.container}
      >
        <Typography variant="subTitle" className={classes.message}>
          {formatMessage({ id: 'deleteDialog.title' })}
        </Typography>
        <Typography>
          {formatMessage(
            { id: 'deleteDialog.message' },
            { entityName }
          )}
        </Typography>
        {errorMessage && (
          <Typography color="error" className={classes.error}>
            {errorMessage}
          </Typography>
        )}
        <div className={classes.actions}>
          <Button
            colorVariant="secondary"
            disabled={isLoading}
            onClick={onClose}
            variant="secondary"
          >
            {formatMessage({ id: 'btn.cancel' })}
          </Button>
          <Button
            disabled={isLoading}
            isLoading={isLoading}
            onClick={onConfirm}
            variant="primary"
            colorVariant="primary"
          >
            {formatMessage({ id: 'btn.confirm' })}
          </Button>
        </div>
      </div>
    </Dialog>
  );
};

export default DeleteDialog;
