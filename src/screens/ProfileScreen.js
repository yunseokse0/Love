import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { logout } from '../store/slices/authSlice';
import { fetchUserProfile } from '../store/slices/userSlice';
import { useMoodTheme } from '../hooks/useMoodTheme';

export default function ProfileScreen() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const profile = useSelector((state) => state.user.profile);
  const { colors } = useMoodTheme();

  useEffect(() => {
    dispatch(fetchUserProfile());
  }, []);

  const handleLogout = () => {
    Alert.alert(
      t('profile.logout'),
      '로그아웃 하시겠습니까?',
      [
        { text: '취소', style: 'cancel' },
        {
          text: t('profile.logout'),
          onPress: () => dispatch(logout()),
        },
      ]
    );
  };

  return (
    <LinearGradient colors={[colors.background, colors.secondary]} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <Ionicons name="person-circle" size={120} color={colors.primary} />
          </View>
          <Text style={[styles.name, { color: colors.text }]}>
            {user?.name || 'User'}
          </Text>
          <Text style={[styles.email, { color: colors.text }]}>
            {user?.email}
          </Text>
        </View>

        {/* Profile Info */}
        <View style={[styles.infoCard, { backgroundColor: colors.cardBackground }]}>
          <Text style={[styles.sectionTitle, { color: colors.primary }]}>
            자기소개
          </Text>
          <Text style={[styles.infoText, { color: colors.text }]}>
            {profile?.bio || '자기소개가 없습니다.'}
          </Text>
        </View>

        <View style={[styles.infoCard, { backgroundColor: colors.cardBackground }]}>
          <Text style={[styles.sectionTitle, { color: colors.primary }]}>
            관심사
          </Text>
          <Text style={[styles.infoText, { color: colors.text }]}>
            {profile?.interests || '관심사가 없습니다.'}
          </Text>
        </View>

        {/* Settings */}
        <View style={[styles.settingsCard, { backgroundColor: colors.cardBackground }]}>
          <TouchableOpacity style={styles.settingItem}>
            <Ionicons name="create-outline" size={24} color={colors.primary} />
            <Text style={[styles.settingText, { color: colors.text }]}>
              {t('profile.edit')}
            </Text>
            <Ionicons name="chevron-forward" size={24} color={colors.text} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem}>
            <Ionicons name="language-outline" size={24} color={colors.primary} />
            <Text style={[styles.settingText, { color: colors.text }]}>
              {t('profile.language')}
            </Text>
            <Ionicons name="chevron-forward" size={24} color={colors.text} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem}>
            <Ionicons name="notifications-outline" size={24} color={colors.primary} />
            <Text style={[styles.settingText, { color: colors.text }]}>
              {t('profile.notifications')}
            </Text>
            <Ionicons name="chevron-forward" size={24} color={colors.text} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem}>
            <Ionicons name="lock-closed-outline" size={24} color={colors.primary} />
            <Text style={[styles.settingText, { color: colors.text }]}>
              {t('profile.privacy')}
            </Text>
            <Ionicons name="chevron-forward" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>{t('profile.logout')}</Text>
        </TouchableOpacity>
      </ScrollView>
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
  profileHeader: {
    alignItems: 'center',
    marginBottom: 30,
  },
  avatarContainer: {
    marginBottom: 15,
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  email: {
    fontSize: 16,
    opacity: 0.7,
  },
  infoCard: {
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 16,
    lineHeight: 24,
  },
  settingsCard: {
    borderRadius: 15,
    padding: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
  },
  settingText: {
    flex: 1,
    fontSize: 16,
    marginLeft: 15,
  },
  logoutButton: {
    backgroundColor: '#FF6B6B',
    borderRadius: 25,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 20,
  },
  logoutText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

