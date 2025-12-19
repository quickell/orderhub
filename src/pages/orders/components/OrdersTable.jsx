import React, { useMemo, useCallback } from 'react';
import { useIntl } from 'react-intl';
import { createUseStyles } from 'react-jss';
import useTheme from 'misc/hooks/useTheme';
import Card from 'components/Card';
import Typography from 'components/Typography';
import IconButton from 'components/IconButton';
import IconDelete from 'components/icons/Delete';
import { formatDate, formatAmount } from '../utils/formatters';

const getClasses = createUseStyles((theme) => ({
  tableWrapper: {
    boxSizing: 'border-box',
    padding: `${theme.spacing(2.5)}px`,
    width: '100%',
    overflowX: 'auto',
  },
  table: {
    borderCollapse: 'collapse',
    width: '100%',
    minWidth: '100%',
    tableLayout: 'auto',
  },
  tableRow: {
    cursor: 'pointer',
    transition: 'background-color 0.2s ease-out',
    '&:hover': {
      background: theme.card.color.background.edit,
    },
  },
  tableCell: {
    borderBottom: `1px solid ${theme.card.color.border || '#e8e8e8'}`,
    color: theme.typography.color.primary,
    padding: `${theme.spacing(2)}px ${theme.spacing(1.5)}px`,
    textAlign: 'left',
  },
  tableHeader: {
    background: theme.card.color.background.edit,
    borderBottom: `2px solid ${theme.card.color.border || '#e8e8e8'}`,
    fontWeight: 600,
    padding: `${theme.spacing(2)}px ${theme.spacing(1.5)}px`,
    textAlign: 'left',
    color: theme.typography.color.primary,
  },
  rowActions: {
    alignItems: 'center',
    display: 'flex',
    gap: `${theme.spacing(1)}px`,
    justifyContent: 'flex-end',
  },
}));

const OrdersTable = React.memo(({ items, onRowClick, onDeleteClick }) => {
  const { formatMessage } = useIntl();
  const { theme } = useTheme();
  const classes = getClasses({ theme });

  const handleRowClick = useCallback((orderId) => {
    onRowClick(orderId);
  }, [onRowClick]);

  const handleDeleteClick = useCallback((e, orderId) => {
    onDeleteClick(e, orderId);
  }, [onDeleteClick]);

  const handleMouseEnter = useCallback((e) => {
    e.currentTarget.style.background = theme.card.color.background.edit;
  }, [theme.card.color.background.edit]);

  const handleMouseLeave = useCallback((e) => {
    e.currentTarget.style.background = 'transparent';
  }, []);

  const tableHeaders = useMemo(() => [
    { id: 'orders.table.orderDate' },
    { id: 'orders.table.status' },
    { id: 'orders.table.totalAmount' },
    { id: 'orders.table.clientId' },
  ], []);

  const filteredItems = useMemo(() => {
    if (!items || !Array.isArray(items)) {
      return [];
    }
    return items.filter(order => order && order.id);
  }, [items]);

  return (
    <Card disablePaddings>
      <div className={classes.tableWrapper}>
        <table className={classes.table}>
        <thead>
          <tr>
            {tableHeaders.map((header) => (
              <th key={header.id} className={classes.tableHeader}>
                {formatMessage({ id: header.id })}
              </th>
            ))}
            <th className={classes.tableHeader} style={{ width: '80px' }} />
          </tr>
        </thead>
        <tbody>
          {filteredItems.map((order) => {
            const orderId = order.id;
            return (
              <tr
                key={orderId}
                className={classes.tableRow}
                onClick={() => handleRowClick(orderId)}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <td className={classes.tableCell}>
                  {formatDate(order.orderDate)}
                </td>
                <td className={classes.tableCell}>
                  <Typography color="secondary">
                    {order.status || '-'}
                  </Typography>
                </td>
                <td className={classes.tableCell}>
                  {formatAmount(order.totalAmount)}
                </td>
                <td className={classes.tableCell}>
                  {order.clientId || ''}
                </td>
                <td className={classes.tableCell}>
                  <div className={classes.rowActions}>
                    <IconButton
                      colorVariant="secondary"
                      onClick={(e) => handleDeleteClick(e, orderId)}
                    >
                      <IconDelete color="tertiary" size={20} />
                    </IconButton>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      </div>
    </Card>
  );
});

OrdersTable.displayName = 'OrdersTable';

export default OrdersTable;

