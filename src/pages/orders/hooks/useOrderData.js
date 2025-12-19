import { useEffect, useState, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import actionsOrders from 'app/actions/orders';
import actionsClients from 'app/actions/clients';
import { findOrCreateClient } from 'misc/utils/clientUtils';
import { getErrorMessage } from 'misc/utils/errorHandler';
import { validateOrder } from 'misc/utils/validators';
import { sanitizeOrderPayload, sanitizeDate, sanitizeClientPayload, isValidId } from 'misc/utils/sanitize';
import { checkRateLimit } from 'misc/utils/rateLimiter';

const useOrderData = (currentOrder, isCreateMode, id, showToast, formatMessage) => {
  const dispatch = useDispatch();
  const [state, setState] = useState({
    isEditMode: isCreateMode,
    orderData: {
      clientId: '',
      clientName: '',
      orderDate: '',
      status: '',
      totalAmount: '',
      description: '',
    },
    originalOrderData: null,
    validationErrors: {},
  });

  useEffect(() => {
    if (currentOrder && !isCreateMode) {
      let formattedDate = currentOrder.orderDate || '';
      if (formattedDate && typeof formattedDate === 'string') {
        const d = new Date(formattedDate);
        if (!isNaN(d.getTime())) {
          formattedDate = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        }
      } else if (Array.isArray(formattedDate)) {
        const [y, m, d] = formattedDate;
        formattedDate = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      }

      const data = {
        clientId: (currentOrder.client?.id || currentOrder.clientId) || '',
        clientName: currentOrder.client?.name || currentOrder.clientName || '',
        orderDate: formattedDate,
        status: currentOrder.status || '',
        totalAmount: currentOrder.totalAmount?.toString() || '',
        description: currentOrder.description || '',
      };
      setState(prev => ({
        ...prev,
        orderData: data,
        originalOrderData: { ...data },
      }));
    }
  }, [currentOrder, isCreateMode]);

  const handleFieldChange = useCallback((field, value) => {
    setState(prevState => {
      const errors = { ...prevState.validationErrors };
      if (errors[field]) {
        delete errors[field];
      }
      
      const updatedData = { ...prevState.orderData, [field]: value };
      
      if (isCreateMode && field === 'clientName' && value && value.trim()) {
        updatedData.clientId = '';
      }
      
      return {
        ...prevState,
        orderData: updatedData,
        validationErrors: errors
      };
    });
  }, [isCreateMode]);

  const handleEdit = useCallback(() => {
    setState(prevState => ({
      ...prevState,
      isEditMode: true,
      originalOrderData: { ...prevState.orderData }
    }));
  }, []);

  const handleCancel = useCallback(() => {
    if (isCreateMode) {
      return true;
    } else {
      setState(prevState => ({
        ...prevState,
        isEditMode: false,
        orderData: prevState.originalOrderData ? { ...prevState.originalOrderData } : prevState.orderData,
        validationErrors: {}
      }));
      return false;
    }
  }, [isCreateMode]);

  const validateAndPrepareData = () => {
    if (!state?.orderData) {
      showToast(
        formatMessage({ id: 'error.INVALID_DATA' }) || 'Invalid order data',
        'error'
      );
      return null;
    }
    
    const actionType = isCreateMode ? 'create_order' : 'update_order';
    if (!checkRateLimit(actionType)) {
      showToast(formatMessage({ id: 'error.RATE_LIMIT_EXCEEDED' }) || 'Too many requests. Please wait a moment.', 'error');
      return null;
    }
    
    const validationErrors = validateOrder(state.orderData, formatMessage, isCreateMode);
    if (validationErrors && Object.keys(validationErrors).length > 0) {
      setState(prev => ({ ...prev, validationErrors }));
      return null;
    }

    const dateToSend = sanitizeDate(state.orderData.orderDate);
    if (!dateToSend) {
      setState(prev => ({
        ...prev,
        validationErrors: {
          ...prev.validationErrors,
          orderDate: formatMessage({ id: 'validation.orderDate.required' }),
        },
      }));
      return null;
    }

    return dateToSend;
  };

  const createOrder = async (dateToSend, navigate, searchParams, pagesURLs, pages) => {
    const clientName = state.orderData.clientName?.trim() || '';
    if (!clientName) {
      showToast(
        formatMessage({ id: 'validation.clientName.required' }) || 'Client name is required',
        'error'
      );
      return;
    }

    let clientId = null;
    try {
      clientId = await findOrCreateClient(clientName, dispatch);
    } catch (err) {
      const msg = getErrorMessage(err, formatMessage);
      showToast(msg || 'Failed to create or find client', 'error');
      return;
    }
    
    if (!isValidId(clientId)) {
      showToast(formatMessage({ id: 'error.CLIENT_ID_NOT_FOUND' }) || 'Failed to get client ID', 'error');
      return;
    }

    const rawPayload = {
      clientId,
      orderDate: dateToSend,
      status: state.orderData.status || '',
      totalAmount: state.orderData.totalAmount || 0,
      description: state.orderData.description || ''
    };
    
    const payload = sanitizeOrderPayload(rawPayload);
    if (!payload) {
      showToast(
        formatMessage({ id: 'error.INVALID_DATA' }) || 'Invalid order data',
        'error'
      );
      return;
    }

    try {
      await dispatch(actionsOrders.fetchCreateOrder(payload));
      showToast(formatMessage({ id: 'orders.create.success' }), 'success');
      const paramsStr = searchParams ? searchParams.toString() : '';
      navigate(`${pagesURLs[pages.ordersList]}${paramsStr ? `?${paramsStr}` : ''}`);
    } catch (createError) {
      const errorMsg = getErrorMessage(createError, formatMessage);
      showToast(errorMsg || 'Failed to create order', 'error');
    }
  };

  const updateOrder = async (dateToSend) => {
    if (!isValidId(id)) {
      showToast(
        formatMessage({ id: 'error.INVALID_ID' }) || 'Order ID is required',
        'error'
      );
      return;
    }

    let clientIdToUse = state.originalOrderData?.clientId || state.orderData?.clientId;
    const originalClientName = state.originalOrderData?.clientName || '';
    const newClientName = state.orderData?.clientName?.trim() || '';
    
    if (!isValidId(clientIdToUse)) {
      const errorMsg = getErrorMessage('Unable to determine client ID', formatMessage);
      showToast(errorMsg || 'Client ID is required', 'error');
      return;
    }
    
    if (newClientName && newClientName !== originalClientName) {
      try {
        const clientPayload = sanitizeClientPayload({ name: newClientName });
        if (!clientPayload) {
          showToast(
            formatMessage({ id: 'error.INVALID_DATA' }) || 'Invalid client data',
            'error'
          );
          return;
        }
        await dispatch(actionsClients.fetchUpdateClient(clientIdToUse, clientPayload));
      } catch (err) {
        const msg = getErrorMessage(err, formatMessage);
        showToast(msg || 'Failed to update client name', 'error');
        return;
      }
    }
    
    const rawPayload = {
      clientId: clientIdToUse,
      orderDate: dateToSend,
      status: state.orderData.status || '',
      totalAmount: state.orderData.totalAmount || 0,
      description: state.orderData.description || ''
    };
    
    const payload = sanitizeOrderPayload(rawPayload);
    if (!payload) {
      showToast(
        formatMessage({ id: 'error.INVALID_DATA' }) || 'Invalid order data',
        'error'
      );
      return;
    }
    
    try {
      await dispatch(actionsOrders.fetchUpdateOrder(id, payload));
      setState(prev => ({ ...prev, isEditMode: false }));
      showToast(formatMessage({ id: 'orders.update.success' }), 'success');
      dispatch(actionsOrders.fetchOrder(id));
    } catch (updateError) {
      const errorMsg = getErrorMessage(updateError, formatMessage);
      showToast(errorMsg || 'Failed to update order', 'error');
    }
  };

  const handleSave = async (isCreatingOrder, isUpdatingOrder, isCreatingClient, navigate, searchParams, pagesURLs, pages) => {
    if (isCreatingOrder || isUpdatingOrder || isCreatingClient) {
      return;
    }

    const dateToSend = validateAndPrepareData();
    if (!dateToSend) {
      return;
    }

    try {
      if (isCreateMode) {
        await createOrder(dateToSend, navigate, searchParams, pagesURLs, pages);
      } else {
        await updateOrder(dateToSend);
      }
    } catch (error) {
      const msg = getErrorMessage(error, formatMessage);
      showToast(msg || 'An error occurred', 'error');
    }
  };

  return {
    orderData: state.orderData,
    isEditMode: state.isEditMode,
    validationErrors: state.validationErrors,
    handleFieldChange,
    handleEdit,
    handleCancel,
    handleSave,
  };
};

export default useOrderData;

