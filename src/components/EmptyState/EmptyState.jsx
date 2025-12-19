import React from 'react';
import { useIntl } from 'react-intl';
import Card from '../Card';
import Typography from '../Typography';
import IconNoData from '../icons/NoData';
import Button from '../Button';

const EmptyState = ({
  titleId,
  descriptionId,
  errorMessage,
  onRetry,
  isError = false,
  className,
}) => {
  const { formatMessage } = useIntl();

  return (
    <div className={className} style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      width: '100%',
    }}>
      <Card variant={isError ? 'error' : undefined} style={{
        width: '100%',
        maxWidth: '600px',
      }}>
        <div style={{
          alignItems: 'center',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          padding: '48px 32px',
          textAlign: 'center',
        }}>
          <IconNoData size={64} />
          <Typography variant="h5" color={isError ? 'error' : undefined}>
            {formatMessage({ id: titleId })}
          </Typography>
          {errorMessage && (
            <Typography color={isError ? 'error' : undefined}>
              {errorMessage}
            </Typography>
          )}
          {descriptionId && !errorMessage && (
            <Typography color={isError ? 'error' : undefined}>
              {formatMessage({ id: descriptionId })}
            </Typography>
          )}
          {isError && onRetry && (
            <Button onClick={onRetry} variant="primary">
              <Typography color="inherit">
                <strong>{formatMessage({ id: titleId?.includes('clients') ? 'clients.list.retry' : 'orders.list.retry' }) || 'Retry'}</strong>
              </Typography>
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
};

export default EmptyState;

