import { useState, useCallback } from 'react';

const useDeleteDialog = () => {
  const [dialogState, setDialogState] = useState({
    open: false,
    entityId: null,
  });

  const openDialog = useCallback((entityId) => {
    setDialogState({ open: true, entityId });
  }, []);

  const closeDialog = useCallback(() => {
    setDialogState({ open: false, entityId: null });
  }, []);

  return {
    deleteDialogOpen: dialogState.open,
    deletingEntityId: dialogState.entityId,
    openDeleteDialog: openDialog,
    closeDeleteDialog: closeDialog,
  };
};

export default useDeleteDialog;

