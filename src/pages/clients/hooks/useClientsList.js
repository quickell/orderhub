import { useEffect, useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useIntl } from 'react-intl';
import useToast from 'misc/hooks/useToast';
import { getErrorMessage } from 'misc/utils/errorHandler';
import actionsClients from 'app/actions/clients';
import { sanitizeInteger, isValidId } from 'misc/utils/sanitize';
import pagesURLs from 'constants/pagesURLs';
import * as pages from 'constants/pages';

export const useClientsList = () => {
  const { formatMessage } = useIntl();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const {
    items = [],
    pagination = { page: 1, size: 10, total: 0 },
    isFetchingClients,
    isDeletingClient,
    errors,
    deleteErrors,
  } = useSelector(({ clients }) => clients || {});

  const currentPage = sanitizeInteger(searchParams.get('page') || '1', 1, 1000, 1);
  const pageSize = sanitizeInteger(searchParams.get('size') || '10', 1, 100, 10);

  const [state, setState] = useState({
    showFilters: false,
    filters: {
      name: searchParams.get('name') || '',
    },
  });

  const [deleteState, setDeleteState] = useState({ open: false, id: null });
  const { toastMessage, toastType, showToast, hideToast } = useToast();

  const loadClients = useCallback(() => {
    try {
      const nameFilter = searchParams.get('name') || '';
      
      const params = {
        page: currentPage - 1,
        size: pageSize,
      };
      
      if (nameFilter && nameFilter.trim()) {
        params.name = nameFilter.trim();
      }
      
      dispatch(actionsClients.fetchClients(params));
    } catch (error) {
      console.error('Error loading clients:', error);
      dispatch(actionsClients.errorClients([{ code: 'LOAD_ERROR', description: 'Failed to load clients' }]));
    }
  }, [dispatch, currentPage, pageSize, searchParams]);

  useEffect(() => {
    setState((prevState) => ({
      ...prevState,
      filters: {
        name: searchParams.get('name') || '',
      },
    }));
  }, [searchParams]);

  useEffect(() => {
    loadClients();
  }, [loadClients]);

  const handleDeleteClick = useCallback((e, clientId) => {
    e?.stopPropagation();
    setDeleteState({ open: true, id: clientId });
  }, []);

  const handleDeleteConfirm = useCallback(async () => {
    if (!deleteState?.id || isDeletingClient) {
      return;
    }
    
    const idToDelete = deleteState.id;
    if (!isValidId(idToDelete)) {
      showToast(
        formatMessage({ id: 'error.INVALID_ID' }) || 'Invalid client ID',
        'error'
      );
      setDeleteState({ open: false, id: null });
      return;
    }

    try {
      await dispatch(actionsClients.fetchDeleteClient(idToDelete));
      showToast(formatMessage({ id: 'clients.delete.success' }), 'success');
      setDeleteState({ open: false, id: null });
      setTimeout(() => {
        if (loadClients && typeof loadClients === 'function') {
          loadClients();
        }
      }, 400);
    } catch (error) {
      const errorMessage = getErrorMessage(error, formatMessage);
      showToast(errorMessage || 'Failed to delete client', 'error');
    }
  }, [deleteState.id, isDeletingClient, dispatch, formatMessage, showToast, loadClients]);

  const handleDeleteCancel = () => {
    setDeleteState({ open: false, id: null });
  };

  useEffect(() => {
    if (deleteState.open && deleteState.id && !isDeletingClient && deleteErrors && deleteErrors.length > 0) {
      const errorMessage = getErrorMessage(deleteErrors, formatMessage);
      showToast(errorMessage, 'error');
    }
  }, [isDeletingClient, deleteErrors, deleteState.open, deleteState.id, formatMessage, showToast]);

  const handleFilterChange = useCallback((field, value) => {
    setState(prevState => ({
      ...prevState,
      filters: {
        ...prevState.filters,
        [field]: value
      }
    }));
  }, []);

  const handleApplyFilters = useCallback(() => {
    const params = new URLSearchParams();
    params.set('page', '1');
    params.set('size', String(pageSize));
    
    if (state.filters.name && state.filters.name.trim()) {
      params.set('name', state.filters.name.trim());
    }
    
    setSearchParams(params);
    setState(prevState => ({ ...prevState, showFilters: false }));
  }, [state.filters.name, pageSize, setSearchParams]);

  const handleClearFilters = useCallback(() => {
    setState(prevState => ({
      ...prevState,
      filters: {
        name: ''
      }
    }));
    const params = new URLSearchParams();
    params.set('page', '1');
    params.set('size', String(pageSize));
    setSearchParams(params);
  }, [pageSize, setSearchParams]);

  const handlePageChange = useCallback((newPage) => {
    if (!newPage || newPage < 1) {
      return;
    }
    const params = new URLSearchParams(searchParams);
    params.set('page', String(newPage));
    setSearchParams(params);
  }, [searchParams, setSearchParams]);

  const handleRowClick = useCallback((clientId) => {
    if (!isValidId(clientId)) {
      return;
    }
    const params = new URLSearchParams(searchParams);
    const paramsStr = params.toString();
    navigate(`${pagesURLs[pages.clientDetail]}/${clientId}${paramsStr ? `?${paramsStr}` : ''}`);
  }, [searchParams, navigate]);

  const handleAddClient = useCallback(() => {
    const params = new URLSearchParams(searchParams);
    const paramsStr = params.toString();
    navigate(`${pagesURLs[pages.clientDetail]}/create${paramsStr ? `?${paramsStr}` : ''}`);
  }, [searchParams, navigate]);

  return {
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
  };
};

