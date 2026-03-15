/**
 * Socket.IO Context & Hooks
 * Manages WebSocket connections and real-time data
 */

import React, { createContext, useContext, useEffect, useCallback, useState } from 'react';
import { socketService } from '../services/socketService';
import { useAuth } from './AdvancedAuthContext';

// Create Socket Context
const SocketContext = createContext(null);

/**
 * Socket Provider Component
 * Wraps app and manages socket connections
 */
export const SocketProvider = ({ children }) => {
  const { user, userType, isAuthenticated } = useAuth();
  const [socketConnected, setSocketConnected] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [balanceUpdate, setBalanceUpdate] = useState(null);
  const [unreadCount, setUnreadCount] = useState(0);

  // Connect socket when authenticated
  useEffect(() => {
    if (isAuthenticated && user) {
      const token = localStorage.getItem('authToken');
      socketService.connect(token, userType, user._id || user.userId);

      const handleConnected = () => setSocketConnected(true);
      const handleDisconnected = () => setSocketConnected(false);

      socketService.on('socketConnected', handleConnected);
      socketService.on('socketDisconnected', handleDisconnected);

      return () => {
        socketService.off('socketConnected', handleConnected);
        socketService.off('socketDisconnected', handleDisconnected);
      };
    } else {
      socketService.disconnect();
      setSocketConnected(false);
    }
  }, [isAuthenticated, user, userType]);

  // Subscribe to notifications
  useEffect(() => {
    if (!socketConnected) return;

    const unsubscribe = socketService.onNotification((notification) => {
      setNotifications(prev => [notification, ...prev].slice(0, 50));
      setUnreadCount(prev => prev + 1);
    });

    return unsubscribe;
  }, [socketConnected]);

  // Subscribe to balance updates
  useEffect(() => {
    if (!socketConnected) return;

    const unsubscribe = socketService.onBalanceUpdate((data) => {
      setBalanceUpdate(data);
    });

    return unsubscribe;
  }, [socketConnected]);

  const value = {
    socketConnected,
    notifications,
    balanceUpdate,
    unreadCount,
    setUnreadCount,
    clearNotification: (id) => {
      setNotifications(prev => prev.filter(n => n._id !== id));
    },
    clearAllNotifications: () => setNotifications([]),
    socket: socketService
  };

  return (
    <SocketContext.Provider value={value}>
      {children}
    </SocketContext.Provider>
  );
};

/**
 * Hook to use Socket Context
 */
export const useSocket = () => {
  const context = useContext(SocketContext);

  if (!context) {
    throw new Error('useSocket must be used within SocketProvider');
  }

  return context;
};

/**
 * Hook for notifications
 */
export const useNotifications = () => {
  const { notifications, unreadCount, clearNotification, clearAllNotifications } = useSocket();

  return {
    notifications,
    unreadCount,
    hasUnread: unreadCount > 0,
    clearNotification,
    clearAllNotifications
  };
};

/**
 * Hook for real-time balance
 */
export const useRealtimeBalance = () => {
  const { balanceUpdate, socketConnected } = useSocket();

  return {
    balanceUpdate,
    isLive: socketConnected && !!balanceUpdate
  };
};

/**
 * Hook for subscribing to socket events
 */
export const useSocketEvent = (event, callback) => {
  const { socketConnected } = useSocket();

  useEffect(() => {
    if (!socketConnected || !callback) return;

    const unsubscribe = socketService.on(event, callback);
    return unsubscribe;
  }, [event, callback, socketConnected]);
};

/**
 * Hook for real-time transactions
 */
export const useRealTimeTransactions = () => {
  const [transaction, setTransaction] = useState(null);
  const { socketConnected } = useSocket();

  useEffect(() => {
    if (!socketConnected) return;

    return socketService.onTransactionUpdate((data) => {
      setTransaction(data);
    });
  }, [socketConnected]);

  return transaction;
};

/**
 * Hook for real-time bets
 */
export const useRealtimeBets = () => {
  const [betData, setBetData] = useState(null);
  const { socketConnected } = useSocket();

  useEffect(() => {
    if (!socketConnected) return;

    return socketService.onBetUpdate((data) => {
      setBetData(data);
    });
  }, [socketConnected]);

  return betData;
};

/**
 * Hook for room management
 */
export const useSocketRoom = (roomName) => {
  const { socketConnected } = useSocket();

  useEffect(() => {
    if (!socketConnected || !roomName) return;

    socketService.joinRoom(roomName);

    return () => {
      socketService.leaveRoom(roomName);
    };
  }, [roomName, socketConnected]);
};

/**
 * Hook for emitting events
 */
export const useSocketEmit = () => {
  const { socketConnected } = useSocket();

  const emit = useCallback((event, data) => {
    if (!socketConnected) {
      console.warn('Cannot emit - socket not connected');
      return;
    }

    socketService.emit(event, data);
  }, [socketConnected]);

  const emitAsync = useCallback((event, data) => {
    if (!socketConnected) {
      return Promise.reject(new Error('Socket not connected'));
    }

    return socketService.emitAsync(event, data);
  }, [socketConnected]);

  return { emit, emitAsync };
};

export default SocketContext;
