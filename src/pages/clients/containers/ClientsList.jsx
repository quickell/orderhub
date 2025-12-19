import React from 'react';
import { createUseStyles } from 'react-jss';
import useTheme from 'misc/hooks/useTheme';
import { useClientsList } from '../hooks/useClientsList';
import EmptyState from 'components/EmptyState';
import DeleteDialog from 'components/DeleteDialog';
import Toast from 'components/Toast';
import Pagination from 'components/Pagination';
import Loading from 'components/Loading';
import ClientsFilters from '../components/ClientsFilters';
import ClientsTable from '../components/ClientsTable';
import ClientsListHeader from '../components/ClientsListHeader';

const getClasses = createUseStyles((theme) => ({
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: `${theme.spacing(2)}px`,
    padding: `${theme.spacing(2)}px`,
  },
  tableCard: {
    maxWidth: '900px',
    margin: '0 auto',
    width: '100%',
    boxSizing: 'border-box',
  },
}));

function ClientsList() {
  const { theme } = useTheme();
  const classes = getClasses({ theme });

  const {
    items,
    pagination,
    isFetchingClients,
    isDeletingClient,
    errors,
    deleteErrors,
    state,
    deleteState,
    currentPage,
    pageSize,
    toastMessage,
    toastType,
    handleFilterChange,
    handleApplyFilters,
    handleClearFilters,
    handlePageChange,
    handleRowClick,
    handleAddClient,
    handleDeleteClick,
    handleDeleteConfirm,
    handleDeleteCancel,
    hideToast,
    setState,
    loadClients,
  } = useClientsList();

  if (isFetchingClients) {
    return <Loading />;
  }

  const handleFilterToggle = () => {
    setState({ ...state, showFilters: !state.showFilters });
  };

  return (
    <div className={classes.container}>
      <ClientsListHeader
        onFilterToggle={handleFilterToggle}
        onAddClient={handleAddClient}
      />

      {state.showFilters && (
        <div className={classes.tableCard}>
          <ClientsFilters
            filters={state.filters}
            onFilterChange={handleFilterChange}
            onApply={handleApplyFilters}
            onClear={handleClearFilters}
          />
        </div>
      )}

      {errors && errors.length > 0 ? (
        <div className={classes.tableCard}>
          <EmptyState
            titleId="clients.list.error"
            descriptionId={null}
            errorMessage={errors[0]?.description || errors[0]?.code || null}
            onRetry={loadClients}
            isError
            className={classes.tableCard}
          />
        </div>
      ) : items && items.length === 0 ? (
        <EmptyState
          titleId="clients.list.empty"
          descriptionId="clients.list.empty.description"
          className={classes.tableCard}
        />
      ) : (
        <div className={classes.tableCard}>
          <ClientsTable
            items={items || []}
            onRowClick={handleRowClick}
            onDeleteClick={handleDeleteClick}
          />
        </div>
      )}

      <Pagination
        onChange={handlePageChange}
        page={currentPage}
        size={pageSize}
        total={pagination?.total || 0}
      />

      <DeleteDialog
        entityName="client"
        errorMessage={
          deleteErrors && deleteErrors.length > 0
            ? deleteErrors[0]?.description || deleteErrors[0]?.code || null
            : null
        }
        isLoading={isDeletingClient}
        onClose={handleDeleteCancel}
        onConfirm={handleDeleteConfirm}
        open={deleteState?.open || false}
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

export default ClientsList;
