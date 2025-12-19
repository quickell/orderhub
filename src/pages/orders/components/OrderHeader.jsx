import React from 'react';
import { useIntl } from 'react-intl';
import { createUseStyles } from 'react-jss';
import Button from 'components/Button';
import Typography from 'components/Typography';
import IconButton from 'components/IconButton';
import IconEdit from 'components/icons/Edit';
import useTheme from 'misc/hooks/useTheme';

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

const OrderHeader = ({ isEditMode, isCreateMode, onEdit, onBack, onCancel, onSave, isSaving }) => {
  const { formatMessage } = useIntl();
  const { theme } = useTheme();
  const classes = getClasses({ theme });

  return (
    <>
      <div className={classes.header}>
        <Typography
          variant="h4"
          style={{
            fontFamily: theme.typography.variants.default.fontFamily || 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          }}
        >
          {formatMessage({ id: 'orders.detail.title' })}
        </Typography>
        <div className={classes.buttonsContainer}>
          {isEditMode || isCreateMode ? (
            <>
              <Button
                colorVariant="secondary"
                onClick={onCancel}
                variant="secondary"
              >
                <Typography>
                  {formatMessage({ id: 'orders.detail.cancel' })}
                </Typography>
              </Button>
              <Button
                isLoading={isSaving}
                onClick={onSave}
                variant="primary"
              >
                <Typography color="inherit">
                  <strong>
                    {formatMessage({ id: isCreateMode ? 'orders.detail.create' : 'orders.detail.save' })}
                  </strong>
                </Typography>
              </Button>
            </>
          ) : (
            <>
              <Button
                colorVariant="secondary"
                onClick={onBack}
                variant="secondary"
              >
                <Typography>
                  {formatMessage({ id: 'orders.detail.back' })}
                </Typography>
              </Button>
              {!isEditMode && !isCreateMode && (
                <IconButton
                  colorVariant="secondary"
                  onClick={onEdit}
                >
                  <IconEdit size={24} />
                </IconButton>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default OrderHeader;

