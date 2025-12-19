import { useEffect, useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useIntl } from 'react-intl';
import useDeleteDialog from 'misc/hooks/useDeleteDialog';
import useToast from 'misc/hooks/useToast';
import { getErrorMessage } from 'misc/utils/errorHandler';
import actionsOrders from 'app/actions/orders';
import { sanitizeNumber, sanitizeInteger, isValidId } from 'misc/utils/sanitize';
import pagesURLs from 'constants/pagesURLs';
import * as pages from 'constants/pages';

export const useOrdersList = () => {
  const { formatMessage } = useIntl();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const {
    items = [],
    pagination = { page: 1, size: 10, total: 0 },
    isFetchingOrders = false,
    isDeletingOrder = false,
    deleteErrors = [],
    errors = [],
  } = useSelector(({ orders }) => orders) || {};

  const userState = useSelector(({ user }) => user);
  const isAuthorized = userState.isAuthorized;

  const currentPage = sanitizeInteger(searchParams.get('page') || '1', 1, 1000, 1);
  const pageSize = sanitizeInteger(searchParams.get('size') || '10', 1, 100, 10);

  const [state, setState] = useState({
    showFilters: false,
    filters: {
      status: searchParams.get('status') || '',
      clientId: searchParams.get('clientId') || '',
      orderDateFrom: searchParams.get('orderDateFrom') || '',
      orderDateTo: searchParams.get('orderDateTo') || '',
      totalAmountFrom: searchParams.get('totalAmountFrom') || '',
      totalAmountTo: searchParams.get('totalAmountTo') || '',
    },
  });

  const loadOrders = useCallback(() => {
    try {
      const statusFilter = searchParams.get('status') || '';
      const clientIdFilter = searchParams.get('clientId') || '';
      const dateFrom = searchParams.get('orderDateFrom') || '';
      const dateTo = searchParams.get('orderDateTo') || '';
      const amountFrom = searchParams.get('totalAmountFrom') || '';
      const amountTo = searchParams.get('totalAmountTo') || '';
      
      const params = {
        page: currentPage,
        size: pageSize,
      };
      
      if (statusFilter && statusFilter.trim()) {
        params.status = statusFilter.trim();
      }
      if (clientIdFilter && clientIdFilter.trim()) {
        params.clientId = clientIdFilter.trim();
      }
      if (dateFrom && dateFrom.trim()) {
        params.orderDateFrom = dateFrom.trim();
      }
      if (dateTo && dateTo.trim()) {
        params.orderDateTo = dateTo.trim();
      }
      
      if (amountFrom && amountFrom.trim()) {
        const num = sanitizeNumber(amountFrom.trim(), 0, 999999999.99);
        if (num > 0) {
          params.totalAmountFrom = num;
        }
      }
      
      if (amountTo && amountTo.trim()) {
        const num = sanitizeNumber(amountTo.trim(), 0, 999999999.99);
        if (num > 0) {
          params.totalAmountTo = num;
        }
      }
      
      dispatch(actionsOrders.fetchOrders(params));
    } catch (error) {
      console.error('Error loading orders:', error);
      dispatch(actionsOrders.errorOrders([{ code: 'LOAD_ERROR', description: 'Failed to load orders' }]));
    }
  }, [searchParams, currentPage, pageSize, dispatch]);

  useEffect(() => {
    setState((prevState) => ({
      ...prevState,
      filters: {
        status: searchParams.get('status') || '',
        clientId: searchParams.get('clientId') || '',
        orderDateFrom: searchParams.get('orderDateFrom') || '',
        orderDateTo: searchParams.get('orderDateTo') || '',
        totalAmountFrom: searchParams.get('totalAmountFrom') || '',
        totalAmountTo: searchParams.get('totalAmountTo') || '',
      },
    }));
  }, [searchParams]);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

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
    
    if (state.filters.status) params.set('status', state.filters.status);
    if (state.filters.clientId) params.set('clientId', state.filters.clientId);
    if (state.filters.orderDateFrom) params.set('orderDateFrom', state.filters.orderDateFrom);
    if (state.filters.orderDateTo) params.set('orderDateTo', state.filters.orderDateTo);
    if (state.filters.totalAmountFrom) params.set('totalAmountFrom', state.filters.totalAmountFrom);
    if (state.filters.totalAmountTo) params.set('totalAmountTo', state.filters.totalAmountTo);
    
    setSearchParams(params);
    setState(prevState => ({ ...prevState, showFilters: false }));
  }, [state.filters, pageSize, setSearchParams]);

  const handleClearFilters = useCallback(() => {
    const clearedFilters = {
      status: '',
      clientId: '',
      orderDateFrom: '',
      orderDateTo: '',
      totalAmountFrom: '',
      totalAmountTo: '',
    };
    setState(prevState => ({
      ...prevState,
      filters: clearedFilters,
    }));
    const params = new URLSearchParams();
    params.set('page', '1');
    params.set('size', pageSize.toString());
    setSearchParams(params);
  }, [pageSize, setSearchParams]);

  const handlePageChange = useCallback((newPage) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', String(newPage));
    setSearchParams(params);
  }, [searchParams, setSearchParams]);

  const handleRowClick = useCallback((orderId) => {
    if (!isValidId(orderId)) {
      return;
    }
    const params = new URLSearchParams(searchParams);
    navigate(`${pagesURLs[pages.orderDetail]}/${orderId}?${params.toString()}`);
  }, [searchParams, navigate]);

  const handleAddOrder = useCallback(() => {
    if (!isAuthorized) {
      const redirect = pagesURLs[pages.orderDetail] + '/create';
      navigate(`${pagesURLs[pages.login]}?redirectPathname=${encodeURIComponent(redirect)}`);
      return;
    }
    const params = new URLSearchParams(searchParams);
    navigate(`${pagesURLs[pages.orderDetail]}/create?${params.toString()}`);
  }, [isAuthorized, searchParams, navigate]);

  const { deleteDialogOpen, deletingEntityId, openDeleteDialog, closeDeleteDialog } = useDeleteDialog();
  const { toastMessage, toastType, showToast, hideToast } = useToast();

  const handleDeleteClick = useCallback((e, orderId) => {
    e?.stopPropagation();
    openDeleteDialog(orderId);
  }, [openDeleteDialog]);

  const handleDeleteConfirm = useCallback(async () => {
    if (!deletingEntityId || isDeletingOrder) {
      return;
    }
    
    if (!isValidId(deletingEntityId)) {
      showToast(
        formatMessage({ id: 'error.INVALID_ID' }) || 'Invalid order ID',
        'error'
      );
      closeDeleteDialog();
      return;
    }

    try {
      await dispatch(actionsOrders.fetchDeleteOrder(deletingEntityId));
      showToast(formatMessage({ id: 'orders.delete.success' }), 'success');
      closeDeleteDialog();
      setTimeout(() => {
        if (loadOrders && typeof loadOrders === 'function') {
          loadOrders();
        }
      }, 400);
    } catch (error) {
      const errorMessage = getErrorMessage(error, formatMessage);
      showToast(errorMessage || 'Failed to delete order', 'error');
    }
  }, [deletingEntityId, isDeletingOrder, dispatch, formatMessage, showToast, closeDeleteDialog, loadOrders]);

  useEffect(() => {
    if (deleteDialogOpen && deletingEntityId && !isDeletingOrder && deleteErrors && deleteErrors.length > 0) {
      const errorMessage = getErrorMessage(deleteErrors, formatMessage);
      showToast(errorMessage, 'error');
    }
  }, [isDeletingOrder, deleteErrors, deleteDialogOpen, deletingEntityId, formatMessage, showToast]);

  return {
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
    deletingEntityId,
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
  };
};

