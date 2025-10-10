import { io } from 'socket.io-client';
import * as SecureStore from 'expo-secure-store';

// 자동으로 환경 감지
const SOCKET_URL = process.env.NODE_ENV === 'production'
  ? (typeof window !== 'undefined' ? window.location.origin : '')  // Vercel 배포 시
  : 'http://localhost:3000'; // 로컬 개발

class SocketService {
  constructor() {
    this.socket = null;
  }

  async connect() {
    const token = await SecureStore.getItemAsync('authToken');
    
    this.socket = io(SOCKET_URL, {
      auth: {
        token,
      },
      transports: ['websocket'],
    });

    this.socket.on('connect', () => {
      console.log('Socket connected:', this.socket.id);
    });

    this.socket.on('disconnect', () => {
      console.log('Socket disconnected');
    });

    this.socket.on('error', (error) => {
      console.error('Socket error:', error);
    });

    return this.socket;
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  // Chat events
  joinChat(chatId) {
    this.socket?.emit('join_chat', chatId);
  }

  leaveChat(chatId) {
    this.socket?.emit('leave_chat', chatId);
  }

  sendMessage(chatId, message) {
    this.socket?.emit('send_message', { chatId, message });
  }

  onMessage(callback) {
    this.socket?.on('new_message', callback);
  }

  offMessage(callback) {
    this.socket?.off('new_message', callback);
  }

  // Typing indicators
  startTyping(chatId) {
    this.socket?.emit('typing_start', chatId);
  }

  stopTyping(chatId) {
    this.socket?.emit('typing_stop', chatId);
  }

  onTyping(callback) {
    this.socket?.on('user_typing', callback);
  }

  offTyping(callback) {
    this.socket?.off('user_typing', callback);
  }

  // Match notifications
  onMatch(callback) {
    this.socket?.on('new_match', callback);
  }

  offMatch(callback) {
    this.socket?.off('new_match', callback);
  }

  // Online status
  onUserOnline(callback) {
    this.socket?.on('user_online', callback);
  }

  onUserOffline(callback) {
    this.socket?.on('user_offline', callback);
  }

  offUserOnline(callback) {
    this.socket?.off('user_online', callback);
  }

  offUserOffline(callback) {
    this.socket?.off('user_offline', callback);
  }
}

export default new SocketService();

