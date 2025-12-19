import { store } from 'app/index';
import actionsClients from 'app/actions/clients';

export const findOrCreateClient = async (clientName, dispatch) => {
  const trimmedName = clientName.trim();
  
  try {
    await dispatch(actionsClients.fetchClients({}));
    const currentState = store.getState();
    const currentClients = currentState.clients?.items || [];
    
    const clientNameToFind = trimmedName.toLowerCase();
    const matchingClients = currentClients.filter(
      (c) => c.name && c.name.trim().toLowerCase() === clientNameToFind
    );
    
    if (matchingClients.length > 0) {
      return String(matchingClients[0].id);
    }
    
    const clientPayload = { name: trimmedName };
    const newClient = await dispatch(actionsClients.fetchCreateClient(clientPayload));
    
    let clientId = null;
    if (newClient?.id) {
      clientId = newClient.id;
    } else if (newClient?.data?.id) {
      clientId = newClient.data.id;
    }
    
    if (clientId) {
      return String(clientId);
    }
    
    throw new Error('Failed to get client ID after creation');
  } catch (error) {
    const currentState = store.getState();
    const clientErrors = currentState.clients?.createErrors || [];
    
    const isUniqueError = (errorText) => 
      errorText.includes('уникальности') || 
      errorText.includes('unique constraint') || 
      errorText.includes('already exists');
    
    let errorText = '';
    if (Array.isArray(error) && error.length > 0) {
      errorText = error[0].description || error[0].message || JSON.stringify(error[0]);
    } else if (clientErrors.length > 0) {
      errorText = clientErrors[0].description || clientErrors[0].message || JSON.stringify(clientErrors[0]);
    } else if (error?.message) {
      errorText = error.message;
    }
    
    if (errorText && isUniqueError(errorText)) {
      try {
        await dispatch(actionsClients.fetchClients({}));
        const retryState = store.getState();
        const retryClients = retryState.clients?.items || [];
        const clientNameToFind = trimmedName.toLowerCase();
        const matchingClients = retryClients.filter(
          (c) => c.name && c.name.trim().toLowerCase() === clientNameToFind
        );
        
        if (matchingClients.length > 0) {
          return String(matchingClients[0].id);
        }
      } catch (retryError) {
      }
    }
    
    throw new Error(errorText || 'Failed to find or create client');
  }
};

