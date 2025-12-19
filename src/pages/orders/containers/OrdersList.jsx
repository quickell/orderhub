import React from 'react';
import { useIntl } from 'react-intl';
import { createUseStyles } from 'react-jss';
import useTheme from 'misc/hooks/useTheme';
import { useOrdersList } from '../hooks/useOrdersList';
import EmptyState from 'components/EmptyState';
import Button from 'components/Button';
import Typography from 'components/Typography';
import DeleteDialog from 'components/DeleteDialog';
import Toast from 'components/Toast';
import Pagination from 'components/Pagination';
import Loading from 'components/Loading';
import OrdersFilters from '../components/OrdersFilters';
import OrdersTable from '../components/OrdersTable';

const getClasses = createUseStyles((theme) => ({
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: `${theme.spacing(2)}px`,
    padding: `${theme.spacing(2)}px`,
  },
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
  tableCard: {
    maxWidth: '900px',
    margin: '0 auto',
    width: '100%',
    boxSizing: 'border-box',
  },
}));

function OrdersList() {
  const { formatMessage } = useIntl();
  const { theme } = useTheme();
  const classes = getClasses({ theme });

  const {
    items,
    pagination,
    isFetchingOrders,
    isDeletingOrder,
    deleteErrors,
    errors,
    state,
    currentPage,
    pageSize,
    deleteDialogOpen,
    toastMessage,
    toastType,
    handleFilterChange,
    handleApplyFilters,
    handleClearFilters,
    handlePageChange,
    handleRowClick,
    handleAddOrder,
    handleDeleteClick,
    handleDeleteConfirm,
    closeDeleteDialog,
    hideToast,
    setState,
    loadOrders,
  } = useOrdersList();

  return (
    <div className={classes.container}>
      <div className={classes.header}>
        <Typography
          variant="h4"
          style={{
            fontFamily: theme.typography.variants.default.fontFamily || 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          }}
        >
          {formatMessage({ id: 'orders.list.title' })}
        </Typography>
        <div className={classes.buttonsContainer}>
          <Button
            colorVariant="secondary"
            onClick={() => setState({ ...state, showFilters: !state.showFilters })}
            variant="secondary"
          >
            <Typography>
              {formatMessage({ id: 'orders.filter' })}
            </Typography>
          </Button>
          <Button
            onClick={handleAddOrder}
            variant="primary"
          >
            <Typography color="inherit">
              <strong>
                {formatMessage({ id: 'orders.add' })}
              </strong>
            </Typography>
          </Button>
        </div>
      </div>

      {state.showFilters && (
        <div className={classes.tableCard}>
          <OrdersFilters
            filters={state.filters}
            onFilterChange={handleFilterChange}
            onApply={handleApplyFilters}
            onClear={handleClearFilters}
          />
        </div>
      )}

      {isFetchingOrders ? (
        <Loading />
      ) : (
        <>
          {errors && errors.length > 0 ? (
            <EmptyState
              titleId="orders.list.error"
              descriptionId={null}
              errorMessage={errors[0]?.description || errors[0]?.code || null}
              onRetry={loadOrders}
              isError
              className={classes.tableCard}
            />
          ) : items && items.length === 0 ? (
            <EmptyState
              titleId="orders.list.empty"
              descriptionId="orders.list.empty.description"
              className={classes.tableCard}
            />
          ) : (
            <div className={classes.tableCard}>
              <OrdersTable
                items={items}
                onRowClick={handleRowClick}
                onDeleteClick={handleDeleteClick}
              />
            </div>
          )}
          <Pagination
            onChange={handlePageChange}
            page={currentPage}
            size={pageSize}
            total={pagination.total}
          />
        </>
      )}

      <DeleteDialog
        entityName={formatMessage({ id: 'page.orders' })}
        errorMessage={
          deleteErrors && deleteErrors.length > 0
            ? deleteErrors[0].description || deleteErrors[0].code
            : null
        }
        isLoading={isDeletingOrder}
        onClose={closeDeleteDialog}
        onConfirm={handleDeleteConfirm}
        open={deleteDialogOpen}
      />

      <Toast
        autoHideDuration={3000}
        message={toastMessage}
        onClose={hideToast}
        open={!!toastMessage}
        type={toastType}
      />
    </div>
  );
}

export default OrdersList;
