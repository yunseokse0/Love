import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Modal,
  TextInput,
  Alert,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { useMoodTheme } from '../hooks/useMoodTheme';
import { wishlistAPI } from '../services/api';

export default function WishlistScreen({ navigation }) {
  const { t } = useTranslation();
  const { colors } = useMoodTheme();

  const [wishes, setWishes] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [wishText, setWishText] = useState('');

  useEffect(() => {
    loadWishes();
  }, []);

  const loadWishes = async () => {
    try {
      const response = await wishlistAPI.getWishes();
      setWishes(response.data);
    } catch (error) {
      console.error('Failed to load wishes:', error);
    }
  };

  const handleAddWish = async () => {
    if (!wishText.trim()) {
      Alert.alert('오류', '위시 내용을 입력해주세요.');
      return;
    }

    try {
      await wishlistAPI.createWish({ description: wishText });
      setShowAddModal(false);
      setWishText('');
      loadWishes();
      Alert.alert('성공', '위시가 추가되었습니다! 🌟');
    } catch (error) {
      Alert.alert('오류', '위시 추가에 실패했습니다.');
    }
  };

  const handleLikeWish = async (wishId) => {
    try {
      await wishlistAPI.likeWish(wishId);
      loadWishes();
    } catch (error) {
      console.error('Failed to like wish:', error);
    }
  };

  const renderWishCard = ({ item }) => {
    const sparkleAnimation = new Animated.Value(0);

    if (item.bothLiked) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(sparkleAnimation, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: false,
          }),
          Animated.timing(sparkleAnimation, {
            toValue: 0,
            duration: 1000,
            useNativeDriver: false,
          }),
        ])
      ).start();
    }

    const sparkleOpacity = sparkleAnimation.interpolate({
      inputRange: [0, 1],
      outputRange: [0.3, 1],
    });

    return (
      <Animated.View
        style={[
          styles.wishCard,
          {
            backgroundColor: colors.cardBackground,
            opacity: item.bothLiked ? sparkleOpacity : 1,
          },
        ]}
      >
        <View style={styles.wishContent}>
          <View style={styles.wishIcon}>
            {item.bothLiked ? (
              <Ionicons name="star" size={40} color="#FFD700" />
            ) : (
              <Ionicons name="star-outline" size={40} color={colors.primary} />
            )}
          </View>
          <View style={styles.wishInfo}>
            <Text style={[styles.wishText, { color: colors.text }]}>
              {item.description}
            </Text>
            {item.bothLiked && (
              <Text style={styles.bothLikedText}>
                ✨ 둘 다 좋아해요! ✨
              </Text>
            )}
          </View>
        </View>
        <TouchableOpacity
          style={[
            styles.likeButton,
            {
              backgroundColor: item.liked ? colors.primary : '#EEE',
            },
          ]}
          onPress={() => handleLikeWish(item.id)}
        >
          <Text style={styles.likeButtonText}>
            {item.liked ? '💕' : t('wishlist.i_like_it_too')}
          </Text>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  return (
    <LinearGradient colors={[colors.background, colors.secondary]} style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>
          {t('wishlist.title')}
        </Text>
        <TouchableOpacity onPress={() => setShowAddModal(true)}>
          <Ionicons name="add-circle" size={32} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={wishes}
        renderItem={renderWishCard}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="star-outline" size={80} color={colors.primary} />
            <Text style={[styles.emptyText, { color: colors.text }]}>
              {t('wishlist.no_wishes')}
            </Text>
          </View>
        }
      />

      {/* Add Wish Modal */}
      <Modal
        visible={showAddModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowAddModal(false)}
      >
        <View style={styles.modalContainer}>
          <View style={[styles.modalContent, { backgroundColor: colors.cardBackground }]}>
            <Text style={[styles.modalTitle, { color: colors.primary }]}>
              🌟 {t('wishlist.add_wish')}
            </Text>
            <TextInput
              style={styles.modalInput}
              placeholder={t('wishlist.wish_description')}
              placeholderTextColor="#999"
              value={wishText}
              onChangeText={setWishText}
              multiline
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setShowAddModal(false)}
              >
                <Text style={styles.buttonText}>취소</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.saveButton]}
                onPress={handleAddWish}
              >
                <Text style={styles.buttonText}>추가</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </LinearGradient>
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
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 15,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  listContent: {
    padding: 15,
  },
  wishCard: {
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  wishContent: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  wishIcon: {
    marginRight: 15,
    justifyContent: 'center',
  },
  wishInfo: {
    flex: 1,
  },
  wishText: {
    fontSize: 16,
    lineHeight: 24,
  },
  bothLikedText: {
    fontSize: 14,
    color: '#FFD700',
    fontWeight: 'bold',
    marginTop: 8,
  },
  likeButton: {
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignSelf: 'flex-start',
  },
  likeButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 100,
  },
  emptyText: {
    fontSize: 16,
    marginTop: 20,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: '85%',
    borderRadius: 20,
    padding: 25,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  modalInput: {
    backgroundColor: '#F5F5F5',
    borderRadius: 15,
    padding: 15,
    fontSize: 16,
    marginBottom: 20,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 25,
    marginHorizontal: 5,
  },
  cancelButton: {
    backgroundColor: '#999',
  },
  saveButton: {
    backgroundColor: '#FF1493',
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

