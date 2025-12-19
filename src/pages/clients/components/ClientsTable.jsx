import React, { useMemo, useCallback } from 'react';
import { useIntl } from 'react-intl';
import { createUseStyles } from 'react-jss';
import useTheme from 'misc/hooks/useTheme';
import Card from 'components/Card';
import IconButton from 'components/IconButton';
import IconDelete from 'components/icons/Delete';

const getClasses = createUseStyles((theme) => ({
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

const ClientsTable = React.memo(({ items, onRowClick, onDeleteClick }) => {
  const { formatMessage } = useIntl();
  const { theme } = useTheme();
  const classes = getClasses({ theme });

  const handleRowClick = useCallback((clientId) => {
    onRowClick(clientId);
  }, [onRowClick]);

  const handleDeleteClick = useCallback((e, clientId) => {
    onDeleteClick(e, clientId);
  }, [onDeleteClick]);

  const handleMouseEnter = useCallback((e) => {
    e.currentTarget.style.background = theme.card.color.background.edit;
  }, [theme.card.color.background.edit]);

  const handleMouseLeave = useCallback((e) => {
    e.currentTarget.style.background = 'transparent';
  }, []);

  const tableWrapperStyle = useMemo(() => ({
    boxSizing: 'border-box',
    padding: `${theme.spacing(2.5)}px`,
    width: '100%',
    overflowX: 'auto',
  }), [theme]);

  const filteredItems = useMemo(() => {
    if (!items || !Array.isArray(items)) {
      return [];
    }
    return items.filter(client => client && client.id);
  }, [items]);

  return (
    <Card disablePaddings>
      <div style={tableWrapperStyle}>
        <table className={classes.table}>
        <thead>
          <tr>
            <th className={classes.tableHeader}>
              {formatMessage({ id: 'clients.table.id' })}
            </th>
            <th className={classes.tableHeader}>
              {formatMessage({ id: 'clients.table.name' })}
            </th>
            <th className={classes.tableHeader} />
          </tr>
        </thead>
        <tbody>
          {filteredItems.map((client) => {
            const clientId = client.id;
            return (
              <tr
                key={clientId}
                className={classes.tableRow}
                onClick={() => handleRowClick(clientId)}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <td className={classes.tableCell}>
                  {clientId || ''}
                </td>
                <td className={classes.tableCell}>
                  {client.name || '-'}
                </td>
                <td className={classes.tableCell}>
                  <div className={classes.rowActions}>
                    <IconButton
                      onClick={(e) => handleDeleteClick(e, clientId)}
                      colorVariant="secondary"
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

ClientsTable.displayName = 'ClientsTable';

export default ClientsTable;

