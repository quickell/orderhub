import React from 'react';
import { useIntl } from 'react-intl';
import { createUseStyles } from 'react-jss';
import useTheme from 'misc/hooks/useTheme';
import Button from 'components/Button';
import Typography from 'components/Typography';
import IconButton from 'components/IconButton';
import IconEdit from 'components/icons/Edit';

const getClasses = createUseStyles((theme) => ({
  header: {
    alignItems: 'center',
    display: 'flex',
    justifyContent: 'space-between',
    gap: `${theme.spacing(2)}px`,
    marginBottom: `${theme.spacing(2)}px`,
    maxWidth: '900px',
    margin: '0 auto',
    width: '100%',
    boxSizing: 'border-box',
  },
  buttonsContainer: {
    display: 'flex',
    gap: `${theme.spacing(1)}px`,
  },
}));

const ClientDetailHeader = ({
  isEditMode,
  isCreateMode,
  isCreatingClient,
  isUpdatingClient,
  onEdit,
  onBack,
  onCancel,
  onSave,
}) => {
  const { formatMessage } = useIntl();
  const { theme } = useTheme();
  const classes = getClasses({ theme });

  return (
    <div className={classes.header}>
      <Typography
        variant="h4"
        style={{
          fontFamily: theme.typography.variants.default.fontFamily || 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        {formatMessage({ id: 'clients.detail.title' })}
      </Typography>
      <div className={classes.buttonsContainer}>
        {(isEditMode || isCreateMode) ? (
          <>
            <Button
              colorVariant="secondary"
              onClick={onCancel}
              variant="secondary"
            >
              <Typography>
                {formatMessage({ id: 'clients.detail.cancel' })}
              </Typography>
            </Button>
            <Button
              disabled={isCreatingClient || isUpdatingClient}
              isLoading={isCreatingClient || isUpdatingClient}
              onClick={onSave}
              variant="primary"
            >
              <Typography color="inherit">
                <strong>
                  {formatMessage({ id: isCreateMode ? 'clients.detail.create' : 'clients.detail.save' })}
                </strong>
              </Typography>
            </Button>
          </>
        ) : (
          !isCreateMode && (
            <>
              <Button
                colorVariant="secondary"
                onClick={onBack}
                variant="secondary"
              >
                <Typography>
                  {formatMessage({ id: 'clients.detail.back' })}
                </Typography>
              </Button>
              <IconButton
                onClick={onEdit}
                colorVariant="secondary"
              >
                <IconEdit size={24} />
              </IconButton>
            </>
          )
        )}
      </div>
    </div>
  );
};

export default ClientDetailHeader;

