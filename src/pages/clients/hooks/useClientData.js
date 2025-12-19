import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useIntl } from 'react-intl';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { getErrorMessage } from 'misc/utils/errorHandler';
import { sanitizeClientPayload, isValidId } from 'misc/utils/sanitize';
import { checkRateLimit } from 'misc/utils/rateLimiter';
import actionsClients from 'app/actions/clients';
import { validateClient } from 'misc/utils/validators';
import useToast from 'misc/hooks/useToast';
import pagesURLs from 'constants/pagesURLs';
import * as pages from 'constants/pages';

const useClientData = (currentClient, isCreateMode, id) => {
  const { formatMessage } = useIntl();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { toastMessage, toastType, showToast, hideToast } = useToast();

  const [state, setState] = useState({
    isEditMode: isCreateMode,
    clientData: {
      id: '',
      name: '',
    },
    originalClientData: null,
    validationErrors: {},
  });

  useEffect(() => {
    if (currentClient && !isCreateMode) {
      const data = {
        id: currentClient?.id || '',
        name: currentClient?.name || '',
      };
      if (data.id || data.name) {
        setState(prev => ({
          ...prev,
          clientData: data,
          originalClientData: { ...data },
        }));
      }
    }
  }, [currentClient, isCreateMode]);

  const handleFieldChange = (field, value) => {
    setState((prevState) => {
      const newErrors = { ...prevState.validationErrors };
      if (newErrors[field]) {
        delete newErrors[field];
      }

      return {
        ...prevState,
        clientData: {
          ...prevState.clientData,
          [field]: value
        },
        validationErrors: newErrors
      };
    });
  };

  const handleEdit = () => {
    setState((prevState) => ({
      ...prevState,
      isEditMode: true,
      originalClientData: { ...prevState.clientData }
    }));
  };

  const handleCancel = () => {
    if (isCreateMode) {
      navigate(`${pagesURLs[pages.clientsList]}?${searchParams.toString()}`);
    } else {
      setState((prevState) => ({
        ...prevState,
        isEditMode: false,
        clientData: prevState.originalClientData ? { ...prevState.originalClientData } : prevState.clientData,
        validationErrors: {}
      }));
    }
  };

  const handleBack = () => {
    navigate(`${pagesURLs[pages.clientsList]}?${searchParams.toString()}`);
  };

  const handleSave = async (isCreatingClient, isUpdatingClient) => {
    if (isCreatingClient || isUpdatingClient) {
      return;
    }

    if (!state?.clientData || typeof state.clientData !== 'object') {
      showToast(
        formatMessage({ id: 'error.INVALID_DATA' }) || 'Invalid client data',
        'error'
      );
      return;
    }

    const actionType = isCreateMode ? 'create_client' : 'update_client';
    if (!checkRateLimit(actionType)) {
      showToast(
        formatMessage({ id: 'error.RATE_LIMIT_EXCEEDED' }) || 'Too many requests. Please wait a moment.',
        'error'
      );
      return;
    }

    const errors = validateClient(state.clientData, formatMessage);
    if (errors && Object.keys(errors).length > 0) {
      setState(prev => ({ ...prev, validationErrors: errors }));
      return;
    }

    const payload = sanitizeClientPayload(state.clientData);
    if (!payload) {
      showToast(
        formatMessage({ id: 'error.INVALID_DATA' }) || 'Invalid client data',
        'error'
      );
      return;
    }

    try {
      if (isCreateMode) {
        await dispatch(actionsClients.fetchCreateClient(payload));
        showToast(formatMessage({ id: 'clients.create.success' }), 'success');
        const searchParamsStr = searchParams ? searchParams.toString() : '';
        navigate(`${pagesURLs[pages.clientsList]}${searchParamsStr ? `?${searchParamsStr}` : ''}`);
      } else {
        const clientId = id || state.clientData?.id;
        if (!isValidId(clientId)) {
          showToast(
            formatMessage({ id: 'error.CLIENT_ID_NOT_FOUND' }) || 'Client ID is required',
            'error'
          );
          return;
        }
        await dispatch(actionsClients.fetchUpdateClient(clientId, payload));
        setState(prev => ({ ...prev, isEditMode: false }));
        showToast(formatMessage({ id: 'clients.update.success' }), 'success');
        dispatch(actionsClients.fetchClient(clientId));
      }
    } catch (error) {
      const errorMsg = getErrorMessage(error, formatMessage);
      showToast(errorMsg || 'An error occurred', 'error');
    }
  };

  return {
    state,
    toastMessage,
    toastType,
    handleFieldChange,
    handleEdit,
    handleCancel,
    handleBack,
    handleSave,
    hideToast,
  };
};

export default useClientData;

