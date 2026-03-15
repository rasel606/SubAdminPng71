/**
 * Socket.IO Integration Service
 * Handles real-time communication for notifications, live updates, etc.
 */

import io from 'socket.io-client';

const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

class SocketService {
  constructor() {
    this.socket = null;
    this.connected = false;
    this.listeners = new Map();
  }

  /**
   * Connect to socket server with authentication
   */
  connect(token, userType, userId) {
    if (this.socket?.connected) {
      return this.socket;
    }

    this.socket = io(SOCKET_URL, {
      auth: {
        token,
        userType,
        userId
      },
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5
    });

    // Connection events
    this.socket.on('connect', () => {
      this.connected = true;
      console.log('Socket connected:', this.socket.id);
      this.emit('socketConnected', { id: this.socket.id });
    });

    this.socket.on('disconnect', () => {
      this.connected = false;
      console.log('Socket disconnected');
      this.emit('socketDisconnected');
    });

    this.socket.on('connect_error', (error) => {
      console.error('Connection error:', error);
      this.emit('connectionError', error);
    });

    return this.socket;
  }

  /**
   * Disconnect from socket server
   */
  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.connected = false;
    }
  }

  /**
   * Subscribe to an event
   */
  on(event, callback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }

    this.listeners.get(event).push(callback);

    if (this.socket) {
      this.socket.on(event, callback);
    }

    return () => this.off(event, callback);
  }

  /**
   * Unsubscribe from an event
   */
  off(event, callback) {
    if (this.socket) {
      this.socket.off(event, callback);
    }

    const callbacks = this.listeners.get(event);
    if (callbacks) {
      const index = callbacks.indexOf(callback);
      if (index > -1) {
        callbacks.splice(index, 1);
      }
    }
  }

  /**
   * Emit an event
   */
  emit(event, data) {
    if (this.socket?.connected) {
      this.socket.emit(event, data);
    } else {
      console.warn(`Cannot emit ${event} - socket not connected`);
    }
  }

  /**
   * Emit with callback (ACK)
   */
  emitAsync(event, data) {
    return new Promise((resolve, reject) => {
      if (!this.socket?.connected) {
        reject(new Error('Socket not connected'));
        return;
      }

      this.socket.emit(event, data, (response) => {
        if (response?.error) {
          reject(new Error(response.error));
        } else {
          resolve(response);
        }
      });
    });
  }

  /**
   * Join a room
   */
  joinRoom(roomName) {
    this.emit('joinRoom', { room: roomName });
  }

  /**
   * Leave a room
   */
  leaveRoom(roomName) {
    this.emit('leaveRoom', { room: roomName });
  }

  /**
   * Subscribe to notifications
   */
  onNotification(callback) {
    return this.on('notification', callback);
  }

  /**
   * Subscribe to real-time balance updates
   */
  onBalanceUpdate(callback) {
    return this.on('balanceUpdate', callback);
  }

  /**
   * Subscribe to transaction updates
   */
  onTransactionUpdate(callback) {
    return this.on('transactionUpdate', callback);
  }

  /**
   * Subscribe to bet updates
   */
  onBetUpdate(callback) {
    return this.on('betUpdate', callback);
  }

  /**
   * Subscribe to game results
   */
  onGameResult(callback) {
    return this.on('gameResult', callback);
  }

  /**
   * Subscribe to withdrawal status updates
   */
  onWithdrawalUpdate(callback) {
    return this.on('withdrawalUpdate', callback);
  }

  /**
   * Subscribe to affiliate updates
   */
  onAffiliateUpdate(callback) {
    return this.on('affiliateUpdate', callback);
  }

  /**
   * Subscribe to user online status
   */
  onUserStatusUpdate(callback) {
    return this.on('userStatusUpdate', callback);
  }

  /**
   * Subscribe to live chat messages
   */
  onChatMessage(callback) {
    return this.on('chatMessage', callback);
  }

  /**
   * Subscribe to admin alerts
   */
  onAdminAlert(callback) {
    return this.on('adminAlert', callback);
  }

  /**
   * Send chat message
   */
  sendMessage(message) {
    this.emit('sendMessage', message);
  }

  /**
   * Typing indicator
   */
  sendTypingIndicator() {
    this.emit('typing', {});
  }

  /**
   * Get connection status
   */
  isConnected() {
    return this.connected && this.socket?.connected;
  }

  /**
   * Get socket ID
   */
  getSocketId() {
    return this.socket?.id;
  }

  /**
   * Clear all listeners
   */
  clearListeners() {
    this.listeners.forEach((callbacks, event) => {
      callbacks.forEach(callback => {
        if (this.socket) {
          this.socket.off(event, callback);
        }
      });
    });
    this.listeners.clear();
  }
}

// Export singleton instance
export const socketService = new SocketService();

export default SocketService;
