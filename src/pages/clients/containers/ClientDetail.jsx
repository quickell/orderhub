import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createUseStyles } from 'react-jss';
import { useParams, useNavigate } from 'react-router-dom';
import useTheme from 'misc/hooks/useTheme';
import actionsClients from 'app/actions/clients';
import Loading from 'components/Loading';
import ServerErrors from 'components/ServerErrors';
import Toast from 'components/Toast';
import ClientDetailHeader from '../components/ClientDetailHeader';
import ClientDetailForm from '../components/ClientDetailForm';
import useClientData from '../hooks/useClientData';
import pagesURLs from 'constants/pagesURLs';
import * as pages from 'constants/pages';

const getClasses = createUseStyles((theme) => ({
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: `${theme.spacing(2)}px`,
    padding: `${theme.spacing(2)}px`,
  },
  formCard: {
    maxWidth: '900px',
    margin: '0 auto',
    width: '100%',
    boxSizing: 'border-box',
  },
}));

function ClientDetail() {
  const { theme } = useTheme();
  const classes = getClasses({ theme });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const userState = useSelector(({ user: userReducer }) => userReducer);

  const isCreateMode = id === 'create';
  const isAuthorized = userState?.isAuthorized || false;

  const {
    currentClient,
    isFetchingClient,
    isCreatingClient,
    isUpdatingClient,
    createErrors,
    updateErrors,
  } = useSelector(({ clients }) => clients || {});

  const {
    state,
    toastMessage,
    toastType,
    handleFieldChange,
    handleEdit,
    handleCancel,
    handleBack,
    handleSave,
    hideToast,
  } = useClientData(currentClient, isCreateMode, id);

  useEffect(() => {
    if (!isAuthorized && (isCreateMode || id)) {
      navigate(`${pagesURLs[pages.login]}?redirectPathname=${encodeURIComponent(window.location.pathname)}`);
      return;
    }
    if (!isCreateMode && id) {
      dispatch(actionsClients.fetchClient(id));
    }
  }, [dispatch, id, isCreateMode, isAuthorized, navigate]);

  if (isFetchingClient && !isCreateMode) {
    return <Loading />;
  }

  const displayErrors = isCreateMode ? createErrors : updateErrors;
  const onSave = () => {  
    handleSave(isCreatingClient, isUpdatingClient);
  };

  return (
    <div className={classes.container}>
      <ClientDetailHeader
        isEditMode={state.isEditMode}
        isCreateMode={isCreateMode}
        isCreatingClient={isCreatingClient}
        isUpdatingClient={isUpdatingClient}
        onEdit={handleEdit}
        onBack={handleBack}
        onCancel={handleCancel}
        onSave={onSave}
      />

      <ServerErrors errors={displayErrors} className={classes.formCard} />

      <ClientDetailForm
        clientData={state.clientData}
        isEditMode={state.isEditMode}
        validationErrors={state.validationErrors}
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



export default ClientDetail;

