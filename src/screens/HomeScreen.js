import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import * as SecureStore from 'expo-secure-store';
import { useMoodTheme } from '../hooks/useMoodTheme';
import LanguageSelector from '../components/LanguageSelector';

export default function HomeScreen({ navigation }) {
  const { t, i18n } = useTranslation();
  const user = useSelector((state) => state.auth.user);
  const { colors } = useMoodTheme();
  const [showLanguageSelector, setShowLanguageSelector] = useState(false);

  return (
    <LinearGradient
      colors={[colors.background, colors.secondary]}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.greeting, { color: colors.text }]}>
            {t('home.greeting', { name: user?.name || 'User' })}
          </Text>
          <TouchableOpacity
            style={styles.languageButton}
            onPress={() => setShowLanguageSelector(true)}
          >
            <Ionicons name="globe-outline" size={28} color={colors.primary} />
          </TouchableOpacity>
        </View>

        {/* Today's Recommendation Card */}
        <View style={[styles.card, { backgroundColor: colors.cardBackground }]}>
          <Text style={[styles.cardTitle, { color: colors.primary }]}>
            💖 {t('home.today_recommendation')}
          </Text>
          <View style={styles.recommendationContent}>
            <Ionicons name="heart-circle" size={80} color={colors.primary} />
            <Text style={[styles.recommendationText, { color: colors.text }]}>
              {t('home.no_recommendations')}
            </Text>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity
            style={[styles.actionCard, { backgroundColor: colors.cardBackground }]}
            onPress={() => navigation.navigate('Anniversary')}
          >
            <Ionicons name="calendar" size={40} color={colors.primary} />
            <Text style={[styles.actionText, { color: colors.text }]}>
              {t('anniversary.title')}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionCard, { backgroundColor: colors.cardBackground }]}
            onPress={() => navigation.navigate('Wishlist')}
          >
            <Ionicons name="star" size={40} color={colors.primary} />
            <Text style={[styles.actionText, { color: colors.text }]}>
              {t('wishlist.title')}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Language Selector Modal */}
      {showLanguageSelector && (
        <LanguageSelector
          visible={showLanguageSelector}
          onClose={() => setShowLanguageSelector(false)}
        />
      )}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  languageButton: {
    padding: 8,
  },
  card: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  recommendationContent: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  recommendationText: {
    fontSize: 16,
    marginTop: 15,
    textAlign: 'center',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionCard: {
    flex: 1,
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    marginHorizontal: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionText: {
    marginTop: 10,
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
});

