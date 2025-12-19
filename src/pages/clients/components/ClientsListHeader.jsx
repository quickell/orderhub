import React from 'react';
import { useIntl } from 'react-intl';
import { createUseStyles } from 'react-jss';
import useTheme from 'misc/hooks/useTheme';
import Button from 'components/Button';
import Typography from 'components/Typography';

const getClasses = createUseStyles((theme) => ({
  header: {
    alignItems: 'center',
    display: 'flex',
    justifyContent: 'space-between',
    gap: `${theme.spacing(2)}px`,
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

const ClientsListHeader = ({ onFilterToggle, onAddClient }) => {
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
        {formatMessage({ id: 'clients.list.title' })}
      </Typography>
      <div className={classes.buttonsContainer}>
        <Button
          colorVariant="secondary"
          onClick={onFilterToggle}
          variant="secondary"
        >
          <Typography>
            {formatMessage({ id: 'clients.filter' })}
          </Typography>
        </Button>
        <Button
        onClick={onAddClient}
        variant="primary"
        >
          <Typography color="inherit">
            <strong>
              {formatMessage({ id: 'clients.add' })}
            </strong>
          </Typography>
        </Button>
      </div>
    </div>
  );
};
export default ClientsListHeader;

