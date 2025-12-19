import React from 'react';
import { useIntl } from 'react-intl';
import { createUseStyles } from 'react-jss';
import useTheme from 'misc/hooks/useTheme';
import Card from 'components/Card';
import Button from 'components/Button';
import Typography from 'components/Typography';
import TextField from 'components/TextField';

const getClasses = createUseStyles((theme) => ({
  filtersContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: `${theme.spacing(2)}px`,
    padding: `${theme.spacing(2.5)}px`,
    boxSizing: 'border-box',
    width: '100%',
  },
  filtersRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: `${theme.spacing(2)}px`,
  },
  filtersActions: {
    display: 'flex',
    gap: `${theme.spacing(1)}px`,
    justifyContent: 'flex-end',
  },
}));

function ClientsFilters({ filters, onFilterChange, onApply, onClear }) {
  const { formatMessage } = useIntl();
  const { theme } = useTheme();
  const classes = getClasses({ theme });

  return (
    <Card disablePaddings>
      <div className={classes.filtersContainer}>
        <div className={classes.filtersRow}>
          <TextField
            label={formatMessage({ id: 'clients.filter.name' })}
            onChange={(e) => onFilterChange('name', e.target.value)}
            value={filters.name}
          />
        </div>
        <div className={classes.filtersActions}>
          <Button
            colorVariant="secondary"
            onClick={onClear}
            variant="secondary"
          >
            <Typography>
              {formatMessage({ id: 'clients.filter.clear' })}
            </Typography>
          </Button>
          <Button
            onClick={onApply}
            variant="primary"
          >
            <Typography color="inherit">
              <strong>
                {formatMessage({ id: 'clients.filter.apply' })}
              </strong>
            </Typography>
          </Button>
        </div>
      </div>
    </Card>
  );
}

export default ClientsFilters;

