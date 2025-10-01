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
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { Calendar } from 'react-native-calendars';
import { useMoodTheme } from '../hooks/useMoodTheme';
import { anniversaryAPI } from '../services/api';
import { format } from 'date-fns';

export default function AnniversaryScreen({ navigation }) {
  const { t } = useTranslation();
  const { colors } = useMoodTheme();

  const [anniversaries, setAnniversaries] = useState([]);
  const [selectedDate, setSelectedDate] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [description, setDescription] = useState('');

  useEffect(() => {
    loadAnniversaries();
  }, []);

  const loadAnniversaries = async () => {
    try {
      const response = await anniversaryAPI.getAnniversaries();
      setAnniversaries(response.data);
    } catch (error) {
      console.error('Failed to load anniversaries:', error);
    }
  };

  const handleDateSelect = (day) => {
    setSelectedDate(day.dateString);
    setShowAddModal(true);
  };

  const handleSaveAnniversary = async () => {
    if (!description.trim()) {
      Alert.alert('오류', '기념일 설명을 입력해주세요.');
      return;
    }

    try {
      await anniversaryAPI.createAnniversary({
        date: selectedDate,
        description,
      });
      setShowAddModal(false);
      setDescription('');
      loadAnniversaries();
      Alert.alert('성공', '기념일이 추가되었습니다! 💕');
    } catch (error) {
      Alert.alert('오류', '기념일 추가에 실패했습니다.');
    }
  };

  const getMarkedDates = () => {
    const marked = {};
    anniversaries.forEach((ann) => {
      marked[ann.date] = {
        marked: true,
        dotColor: colors.primary,
        customStyles: {
          container: {
            backgroundColor: colors.secondary,
            borderRadius: 16,
          },
          text: {
            color: '#FFF',
            fontWeight: 'bold',
          },
        },
      };
    });
    return marked;
  };

  const renderAnniversaryItem = ({ item }) => (
    <TouchableOpacity
      style={[styles.anniversaryCard, { backgroundColor: colors.cardBackground }]}
    >
      <View style={styles.heartIcon}>
        <Ionicons name="heart" size={40} color={colors.primary} />
      </View>
      <View style={styles.anniversaryInfo}>
        <Text style={[styles.anniversaryDate, { color: colors.primary }]}>
          {format(new Date(item.date), 'yyyy년 MM월 dd일')}
        </Text>
        <Text style={[styles.anniversaryDescription, { color: colors.text }]}>
          {item.description}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <LinearGradient colors={[colors.background, colors.secondary]} style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>
          {t('anniversary.title')}
        </Text>
        <View style={{ width: 28 }} />
      </View>

      <View style={[styles.calendarContainer, { backgroundColor: colors.cardBackground }]}>
        <Calendar
          markedDates={getMarkedDates()}
          onDayPress={handleDateSelect}
          markingType={'custom'}
          theme={{
            todayTextColor: colors.primary,
            arrowColor: colors.primary,
            selectedDayBackgroundColor: colors.primary,
            selectedDayTextColor: '#FFF',
          }}
        />
      </View>

      <Text style={[styles.listTitle, { color: colors.text }]}>
        우리의 기념일 💕
      </Text>

      <FlatList
        data={anniversaries}
        renderItem={renderAnniversaryItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="calendar-outline" size={80} color={colors.primary} />
            <Text style={[styles.emptyText, { color: colors.text }]}>
              {t('anniversary.no_anniversaries')}
            </Text>
          </View>
        }
      />

      {/* Add Anniversary Modal */}
      <Modal
        visible={showAddModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowAddModal(false)}
      >
        <View style={styles.modalContainer}>
          <View style={[styles.modalContent, { backgroundColor: colors.cardBackground }]}>
            <Text style={[styles.modalTitle, { color: colors.primary }]}>
              💝 {t('anniversary.add_anniversary')}
            </Text>
            <Text style={[styles.selectedDateText, { color: colors.text }]}>
              {selectedDate}
            </Text>
            <TextInput
              style={styles.modalInput}
              placeholder={t('anniversary.description')}
              placeholderTextColor="#999"
              value={description}
              onChangeText={setDescription}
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
                onPress={handleSaveAnniversary}
              >
                <Text style={styles.buttonText}>{t('anniversary.save')}</Text>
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
  calendarContainer: {
    margin: 15,
    borderRadius: 15,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  listTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 10,
  },
  listContent: {
    padding: 15,
  },
  anniversaryCard: {
    flexDirection: 'row',
    padding: 15,
    marginBottom: 10,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  heartIcon: {
    marginRight: 15,
    justifyContent: 'center',
  },
  anniversaryInfo: {
    flex: 1,
  },
  anniversaryDate: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  anniversaryDescription: {
    fontSize: 16,
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 50,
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
    marginBottom: 15,
  },
  selectedDateText: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20,
  },
  modalInput: {
    backgroundColor: '#F5F5F5',
    borderRadius: 15,
    padding: 15,
    fontSize: 16,
    marginBottom: 20,
    minHeight: 80,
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

