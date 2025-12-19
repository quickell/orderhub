import { useEffect } from 'react';
import { useIntl } from 'react-intl';
import useDeleteDialog from './useDeleteDialog';
import useToast from './useToast';
import { getErrorMessage } from '../utils/errorHandler';

const useDeleteEntity = ({
  deleteAction,
  refetchAction,
  isDeleting,
  deleteErrors,
  successMessageId,
}) => {
  const { formatMessage } = useIntl();
  const { deleteDialogOpen, deletingEntityId, openDeleteDialog, closeDeleteDialog } = useDeleteDialog();
  const { toastMessage, toastType, showToast, hideToast } = useToast();

  useEffect(() => {
    if (!deleteDialogOpen || !deletingEntityId || isDeleting) {
      return;
    }
    if (deleteErrors && deleteErrors.length > 0) {
      const errorMessage = getErrorMessage(deleteErrors, formatMessage);
      showToast(errorMessage, 'error');
    }
  }, [isDeleting, deleteErrors, deleteDialogOpen, deletingEntityId, formatMessage, showToast]);

  const handleDeleteClick = (e, entityId) => {
    e?.stopPropagation();
    openDeleteDialog(entityId);
  };

  const handleDeleteConfirm = async () => {
    if (!deletingEntityId || isDeleting) {
      return;
    }

    const id = deletingEntityId;
    try {
      await deleteAction(id);
      showToast(formatMessage({ id: successMessageId }), 'success');
      closeDeleteDialog();
      setTimeout(() => {
        refetchAction();
      }, 300);
    } catch (error) {
      const errorMessage = getErrorMessage(error, formatMessage);
      showToast(errorMessage, 'error');
    }
  };

  const handleDeleteCancel = () => {
    closeDeleteDialog();
  };

  return {
    deleteDialogOpen,
    deletingEntityId,
    toastMessage,
    toastType,
    handleDeleteClick,
    handleDeleteConfirm,
    handleDeleteCancel,
    handleToastClose: hideToast,
  };
};

export default useDeleteEntity;

