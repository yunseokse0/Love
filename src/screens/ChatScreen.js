import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import {
  fetchMessages,
  sendMessage,
  addMessage,
  setTyping,
} from '../store/slices/chatSlice';
import socketService from '../services/socket';
import { translateText, detectEmotion } from '../services/translation';
import { useMoodTheme } from '../hooks/useMoodTheme';
import { format } from 'date-fns';

export default function ChatScreen({ route, navigation }) {
  const { chatId, user } = route.params;
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const { messages, typingUsers } = useSelector((state) => state.chat);
  const currentUser = useSelector((state) => state.auth.user);
  const { colors } = useMoodTheme();

  const [messageText, setMessageText] = useState('');
  const [showTranslation, setShowTranslation] = useState(false);
  const flatListRef = useRef(null);
  const glowAnimation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    dispatch(fetchMessages(chatId));
    socketService.joinChat(chatId);

    // Listen for new messages
    const handleNewMessage = (message) => {
      dispatch(addMessage(message));
    };

    const handleTyping = ({ userId, isTyping }) => {
      dispatch(setTyping({ userId, isTyping }));
    };

    socketService.onMessage(handleNewMessage);
    socketService.onTyping(handleTyping);

    return () => {
      socketService.leaveChat(chatId);
      socketService.offMessage(handleNewMessage);
      socketService.offTyping(handleTyping);
    };
  }, [chatId]);

  // Glow animation when user is typing
  useEffect(() => {
    if (typingUsers[user.id]) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(glowAnimation, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: false,
          }),
          Animated.timing(glowAnimation, {
            toValue: 0,
            duration: 1000,
            useNativeDriver: false,
          }),
        ])
      ).start();
    } else {
      glowAnimation.setValue(0);
    }
  }, [typingUsers[user.id]]);

  const handleSend = async () => {
    if (!messageText.trim()) return;

    const newMessage = {
      text: messageText,
      senderId: currentUser.id,
      chatId,
      createdAt: new Date(),
    };

    dispatch(sendMessage({ chatId, message: newMessage }));
    socketService.sendMessage(chatId, newMessage);
    setMessageText('');
    socketService.stopTyping(chatId);
  };

  const handleTextChange = (text) => {
    setMessageText(text);
    
    if (text.length > 0) {
      socketService.startTyping(chatId);
    } else {
      socketService.stopTyping(chatId);
    }
  };

  const renderMessage = ({ item }) => {
    const isMyMessage = item.senderId === currentUser.id;
    const hasEmotion = detectEmotion(item.text, i18n.language);

    return (
      <View
        style={[
          styles.messageBubble,
          isMyMessage ? styles.myMessage : styles.otherMessage,
        ]}
      >
        <LinearGradient
          colors={
            isMyMessage
              ? hasEmotion
                ? ['#FF1493', '#FF69B4', '#FFB6C1']
                : ['#FF69B4', '#FFB6C1']
              : ['#FFF', '#FFF']
          }
          style={[
            styles.bubbleContent,
            hasEmotion && styles.emotionBubble,
          ]}
        >
          <Text
            style={[
              styles.messageText,
              { color: isMyMessage ? '#FFF' : '#333' },
            ]}
          >
            {showTranslation && item.translation
              ? item.translation
              : item.text}
          </Text>
          {hasEmotion && (
            <Text style={styles.emotionIcon}>✨💕</Text>
          )}
        </LinearGradient>
        <Text style={styles.messageTime}>
          {format(new Date(item.createdAt), 'HH:mm')}
        </Text>
      </View>
    );
  };

  const glowColor = glowAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: ['rgba(255, 105, 180, 0)', 'rgba(255, 105, 180, 0.8)'],
  });

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.headerBackground }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="#FFF" />
        </TouchableOpacity>
        
        <Animated.View
          style={[
            styles.userInfo,
            {
              shadowColor: glowColor,
              shadowRadius: 20,
              shadowOpacity: 1,
            },
          ]}
        >
          <Ionicons name="person-circle" size={40} color="#FFF" />
          <View style={styles.userDetails}>
            <Text style={styles.userName}>{user.name}</Text>
            <Text style={styles.userStatus}>
              {typingUsers[user.id] ? t('chat.typing') : t('chat.online')}
            </Text>
          </View>
        </Animated.View>

        <TouchableOpacity onPress={() => setShowTranslation(!showTranslation)}>
          <Ionicons name="language" size={28} color="#FFF" />
        </TouchableOpacity>
      </View>

      {/* Messages */}
      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderMessage}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={styles.messagesList}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
      />

      {/* Input */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={90}
      >
        <View style={[styles.inputContainer, { backgroundColor: colors.cardBackground }]}>
          <View style={styles.emotionButtons}>
            <TouchableOpacity onPress={() => setMessageText(messageText + ' ❤️')}>
              <Text style={styles.emotionButton}>❤️</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setMessageText(messageText + ' 😘')}>
              <Text style={styles.emotionButton}>😘</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setMessageText(messageText + ' 🌸')}>
              <Text style={styles.emotionButton}>🌸</Text>
            </TouchableOpacity>
          </View>

          <TextInput
            style={styles.input}
            placeholder={t('chat.type_message')}
            placeholderTextColor="#999"
            value={messageText}
            onChangeText={handleTextChange}
            multiline
          />

          <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
            <Ionicons name="send" size={24} color="#FFF" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 10,
    paddingTop: 50,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginLeft: 15,
  },
  userDetails: {
    marginLeft: 10,
  },
  userName: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  userStatus: {
    color: '#FFF',
    fontSize: 12,
    opacity: 0.8,
  },
  messagesList: {
    padding: 15,
  },
  messageBubble: {
    marginBottom: 15,
    maxWidth: '70%',
  },
  myMessage: {
    alignSelf: 'flex-end',
  },
  otherMessage: {
    alignSelf: 'flex-start',
  },
  bubbleContent: {
    padding: 12,
    borderRadius: 18,
  },
  emotionBubble: {
    shadowColor: '#FF1493',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 5,
  },
  messageText: {
    fontSize: 16,
  },
  emotionIcon: {
    position: 'absolute',
    top: -10,
    right: -10,
    fontSize: 20,
  },
  messageTime: {
    fontSize: 10,
    color: '#999',
    marginTop: 4,
    alignSelf: 'flex-end',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: '#EEE',
  },
  emotionButtons: {
    flexDirection: 'row',
    marginRight: 10,
  },
  emotionButton: {
    fontSize: 24,
    marginHorizontal: 4,
  },
  input: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
    maxHeight: 100,
  },
  sendButton: {
    marginLeft: 10,
    backgroundColor: '#FF1493',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

