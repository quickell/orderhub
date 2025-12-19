import React from 'react';
import { useIntl } from 'react-intl';
import { createUseStyles } from 'react-jss';
import useTheme from 'misc/hooks/useTheme';
import Card from 'components/Card';
import Button from 'components/Button';
import Typography from 'components/Typography';
import TextField from 'components/TextField';
import Select from 'components/Select';
import MenuItem from 'components/MenuItem';

const getClasses = createUseStyles((theme) => ({
  filtersWrapper: {
    boxSizing: 'border-box',
    padding: `${theme.spacing(2.5)}px`,
    width: '100%',
  },
  filtersContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: `${theme.spacing(2)}px`,
  },
  filtersRow: {
    display: 'grid',
    gridTemplateColumns: '200px 1fr 1fr 1fr 1fr 1fr',
    gap: `${theme.spacing(2)}px`,
    '@media (max-width: 1200px)': {
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    },
  },
  statusSelect: {
    width: '200px',
    display: 'flex',
    flexDirection: 'column',
    gap: `${theme.spacing(1)}px`,
  },
  filtersActions: {
    display: 'flex',
    gap: `${theme.spacing(1)}px`,
    justifyContent: 'flex-end',
  },
}));

const statusOptions = [
  { value: '', label: 'orders.filter.status.all' },
  { value: 'PENDING', label: 'orders.filter.status.pending' },
  { value: 'COMPLETED', label: 'orders.filter.status.completed' },
];

function OrdersFilters({ filters, onFilterChange, onApply, onClear }) {
  const { formatMessage } = useIntl();
  const { theme } = useTheme();
  const classes = getClasses({ theme });

  return (
    <Card disablePaddings>
      <div className={classes.filtersWrapper}>
        <div className={classes.filtersContainer}>
        <div className={classes.filtersRow}>
          <div className={classes.statusSelect}>
            <div
              style={{
                fontWeight: 500,
                fontSize: '14px',
                color: theme.input.color.primary.placeholder || '#888888',
                marginBottom: `${theme.spacing(0.5)}px`,
                fontFamily: theme.typography.variants.default.fontFamily || 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
              }}
            >
              *{formatMessage({ id: 'orders.filter.status' })}
            </div>
            <Select
              fullWidth
              onChange={(e) => onFilterChange('status', e.target.value)}
              value={filters.status}
            >
            {statusOptions.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                <Typography>
                  {formatMessage({ id: option.label })}
                </Typography>
              </MenuItem>
            ))}
            </Select>
          </div>
          <TextField
            label={formatMessage({ id: 'orders.filter.clientId' })}
            onChange={(e) => onFilterChange('clientId', e.target.value)}
            value={filters.clientId}
          />
          <TextField
            inputType="date"
            label={formatMessage({ id: 'orders.filter.orderDateFrom' })}
            onChange={(e) => onFilterChange('orderDateFrom', e.target.value)}
            value={filters.orderDateFrom}
          />
          <TextField
            inputType="date"
            label={formatMessage({ id: 'orders.filter.orderDateTo' })}
            onChange={(e) => onFilterChange('orderDateTo', e.target.value)}
            value={filters.orderDateTo}
          />
          <TextField
            inputType="number"
            label={formatMessage({ id: 'orders.filter.totalAmountFrom' })}
            onChange={(e) => onFilterChange('totalAmountFrom', e.target.value)}
            value={filters.totalAmountFrom}
          />
          <TextField
            inputType="number"
            label={formatMessage({ id: 'orders.filter.totalAmountTo' })}
            onChange={(e) => onFilterChange('totalAmountTo', e.target.value)}
            value={filters.totalAmountTo}
          />
        </div>
        <div className={classes.filtersActions}>
          <Button
            colorVariant="secondary"
            onClick={onClear}
            variant="secondary"
          >
            <Typography>
              {formatMessage({ id: 'orders.filter.clear' })}
            </Typography>
          </Button>
          <Button
            onClick={onApply}
            variant="primary"
          >
            <Typography color="inherit">
              <strong>
                {formatMessage({ id: 'orders.filter.apply' })}
              </strong>
            </Typography>
          </Button>
        </div>
      </div>
      </div>
    </Card>
  );
}

export default OrdersFilters;

