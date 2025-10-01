import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import {
  fetchPotentialMatches,
  likeUser,
  passUser,
  nextCard,
} from '../store/slices/matchingSlice';
import { useMoodTheme } from '../hooks/useMoodTheme';

const { width, height } = Dimensions.get('window');

export default function MatchingScreen() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { potentialMatches, currentIndex, isLoading } = useSelector(
    (state) => state.matching
  );
  const { colors } = useMoodTheme();

  const position = useRef(new Animated.ValueXY()).current;
  const [swipeDirection, setSwipeDirection] = useState(null);

  useEffect(() => {
    dispatch(fetchPotentialMatches());
  }, []);

  const currentUser = potentialMatches[currentIndex];

  const handleLike = () => {
    if (!currentUser) return;
    
    animateCard('right');
    dispatch(likeUser(currentUser.id));
    setTimeout(() => {
      dispatch(nextCard());
      resetPosition();
    }, 300);
  };

  const handlePass = () => {
    if (!currentUser) return;
    
    animateCard('left');
    dispatch(passUser(currentUser.id));
    setTimeout(() => {
      dispatch(nextCard());
      resetPosition();
    }, 300);
  };

  const animateCard = (direction) => {
    const x = direction === 'right' ? width + 100 : -width - 100;
    Animated.spring(position, {
      toValue: { x, y: 0 },
      useNativeDriver: false,
    }).start();
  };

  const resetPosition = () => {
    position.setValue({ x: 0, y: 0 });
    setSwipeDirection(null);
  };

  if (isLoading) {
    return (
      <LinearGradient colors={[colors.background, colors.secondary]} style={styles.container}>
        <Text style={[styles.loadingText, { color: colors.text }]}>
          {t('matching.loading')}
        </Text>
      </LinearGradient>
    );
  }

  if (!currentUser) {
    return (
      <LinearGradient colors={[colors.background, colors.secondary]} style={styles.container}>
        <Text style={[styles.noMoreText, { color: colors.text }]}>
          {t('matching.no_more_users')}
        </Text>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={[colors.background, colors.secondary]} style={styles.container}>
      <View style={styles.cardContainer}>
        <Animated.View
          style={[
            styles.card,
            {
              transform: [
                { translateX: position.x },
                { translateY: position.y },
              ],
            },
          ]}
        >
          <View style={styles.cardContent}>
            <View style={styles.imageContainer}>
              <Ionicons name="person-circle" size={200} color={colors.primary} />
            </View>
            <View style={styles.infoContainer}>
              <Text style={styles.name}>{currentUser.name}, {currentUser.age}</Text>
              <Text style={styles.bio}>{currentUser.bio}</Text>
              <Text style={styles.interests}>💝 {currentUser.interests}</Text>
            </View>
          </View>
        </Animated.View>
      </View>

      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          style={[styles.button, styles.passButton]}
          onPress={handlePass}
        >
          <Ionicons name="close" size={40} color="#FFF" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.likeButton]}
          onPress={handleLike}
        >
          <Ionicons name="heart" size={40} color="#FFF" />
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  cardContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: width * 0.9,
    height: height * 0.65,
    borderRadius: 20,
    backgroundColor: '#FFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },
  cardContent: {
    flex: 1,
    borderRadius: 20,
    overflow: 'hidden',
  },
  imageContainer: {
    height: '60%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFE4F0',
  },
  infoContainer: {
    padding: 20,
    backgroundColor: '#FFF',
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  bio: {
    fontSize: 16,
    color: '#666',
    marginBottom: 10,
  },
  interests: {
    fontSize: 14,
    color: '#FF69B4',
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 30,
    paddingHorizontal: 40,
  },
  button: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  passButton: {
    backgroundColor: '#FF6B6B',
  },
  likeButton: {
    backgroundColor: '#FF1493',
  },
  loadingText: {
    fontSize: 20,
    textAlign: 'center',
    marginTop: 100,
  },
  noMoreText: {
    fontSize: 20,
    textAlign: 'center',
    marginTop: 100,
  },
});

