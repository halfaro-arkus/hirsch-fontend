import { useEffect, useCallback, useRef } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchUsersList } from '../store/actions/userActions';
import signalRService from '../services/signalRService';

export const useSignalR = () => {
  const dispatch = useAppDispatch();
  const { currentPage, itemsPerPage, searchTerm } = useAppSelector((state) => state.users);
  const connectionAttempted = useRef(false);

  // Función para refrescar la lista de usuarios
  const refreshUsersList = useCallback(() => {
    console.log('🔄 Refrescando lista de usuarios desde SignalR...');
    dispatch(fetchUsersList({ page: currentPage, itemsPerPage, search: searchTerm }));
  }, [dispatch, currentPage, itemsPerPage, searchTerm]);

  // Callback para cuando se actualizan los favoritos
  const handleFavoritesUpdated = useCallback((username: string) => {
    console.log('🔄 SignalR: Favoritos actualizados para:', username);
    // Refrescar la lista para mostrar los cambios
    refreshUsersList();
  }, [refreshUsersList]);

  // Conectar a SignalR
  const connectToSignalR = useCallback(async () => {
    if (connectionAttempted.current) return;
    
    try {
      connectionAttempted.current = true;
      await signalRService.connect();
      
      // Configurar callback para actualizaciones de favoritos
      signalRService.onFavoritesUpdatedCallback(handleFavoritesUpdated);
      
      console.log('✅ SignalR conectado y configurado correctamente');
    } catch (error) {
      console.error('❌ Error conectando a SignalR:', error);
      connectionAttempted.current = false;
    }
  }, [handleFavoritesUpdated]);

  // Desconectar de SignalR
  const disconnectFromSignalR = useCallback(async () => {
    try {
      signalRService.removeFavoritesUpdatedCallback();
      await signalRService.disconnect();
      connectionAttempted.current = false;
      console.log('🔌 SignalR desconectado');
    } catch (error) {
      console.error('❌ Error desconectando de SignalR:', error);
    }
  }, []);

  // Conectar al montar el componente
  useEffect(() => {
    connectToSignalR();

    // Cleanup al desmontar
    return () => {
      disconnectFromSignalR();
    };
  }, [connectToSignalR, disconnectFromSignalR]);

  // Reconectar si cambian los parámetros de búsqueda
  useEffect(() => {
    if (signalRService.getConnectionStatus()) {
      refreshUsersList();
    }
  }, [currentPage, itemsPerPage, searchTerm, refreshUsersList]);

  return {
    isConnected: signalRService.getConnectionStatus(),
    connect: connectToSignalR,
    disconnect: disconnectFromSignalR,
    refreshUsersList
  };
};
