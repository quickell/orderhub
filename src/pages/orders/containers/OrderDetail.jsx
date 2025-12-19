import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useIntl } from 'react-intl';
import { createUseStyles } from 'react-jss';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import useTheme from 'misc/hooks/useTheme';
import useToast from 'misc/hooks/useToast';
import actionsOrders from 'app/actions/orders';
import Button from 'components/Button';
import Typography from 'components/Typography';
import Toast from 'components/Toast';
import Loading from 'components/Loading';
import ServerErrors from 'components/ServerErrors';
import OrderForm from '../components/OrderForm';
import OrderHeader from '../components/OrderHeader';
import useOrderData from '../hooks/useOrderData';
import pagesURLs from 'constants/pagesURLs';
import * as pages from 'constants/pages';

const getClasses = createUseStyles((theme) => ({
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: `${theme.spacing(2)}px`,
    padding: `${theme.spacing(2)}px`,
  },
}));

function OrderDetail() {
  const { formatMessage } = useIntl();
  const { theme } = useTheme();
  const classes = getClasses({ theme });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const userState = useSelector(({ user: userReducer }) => userReducer);

  const isCreateMode = id === 'create';
  const isAuthorized = userState.isAuthorized;

  const {
    currentOrder,
    isFetchingOrder,
    isCreatingOrder,
    isUpdatingOrder,
    createErrors,
    updateErrors,
  } = useSelector(({ orders }) => orders);
  
  const {
    isCreatingClient,
  } = useSelector(({ clients }) => clients || { isCreatingClient: false });

  const { toastMessage, toastType, showToast, hideToast } = useToast();
  
  const {
    orderData,
    isEditMode,
    validationErrors,
    handleFieldChange,
    handleEdit,
    handleCancel,
    handleSave,
  } = useOrderData(currentOrder, isCreateMode, id, showToast, formatMessage);

  useEffect(() => {
    if (!isAuthorized && (isCreateMode || id)) {
      navigate(`${pagesURLs[pages.login]}?redirectPathname=${encodeURIComponent(window.location.pathname)}`);
      return;
    }
    if (!isCreateMode && id) {
      dispatch(actionsOrders.fetchOrder(id));
    }
  }, [dispatch, id, isCreateMode, isAuthorized, navigate]);


  const handleBack = () => {
    navigate(`${pagesURLs[pages.ordersList]}?${searchParams.toString()}`);
  };

  const onCancel = () => {
    const shouldNavigate = handleCancel();
    if (shouldNavigate) {
      navigate(`${pagesURLs[pages.ordersList]}?${searchParams.toString()}`);
    }
  };

  const onSave = () => {
    handleSave(isCreatingOrder, isUpdatingOrder, isCreatingClient, navigate, searchParams, pagesURLs, pages);
  };


  if (isFetchingOrder && !isCreateMode) {
    return <Loading />;
  }

  if (!isCreateMode && !currentOrder && !isFetchingOrder) {
    return (
      <div className={classes.container}>
        <Typography color="error">
          {formatMessage({ id: 'orders.detail.notFound' }) || 'Order not found'}
        </Typography>
        <Button onClick={handleBack} variant="secondary">
          <Typography>
            {formatMessage({ id: 'orders.detail.back' })}
          </Typography>
        </Button>
      </div>
    );
  }

  const displayErrors = isCreateMode ? createErrors : updateErrors;

  return (
    <div className={classes.container}>
      <OrderHeader
        isEditMode={isEditMode}
        isCreateMode={isCreateMode}
        onEdit={handleEdit}
        onBack={handleBack}
        onCancel={onCancel}
        onSave={onSave}
        isSaving={isCreateMode ? (isCreatingOrder || isCreatingClient) : isUpdatingOrder}
      />

      <ServerErrors errors={displayErrors} />

      <OrderForm
        orderData={orderData}
        isEditMode={isEditMode}
        isCreateMode={isCreateMode}
        validationErrors={validationErrors}
        onFieldChange={handleFieldChange}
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

export default OrderDetail;

