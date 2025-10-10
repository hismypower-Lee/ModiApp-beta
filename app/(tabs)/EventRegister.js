import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';

import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { useEvents } from '../EventContext';


const EventRegisterScreen = () => {
  const { addEvent } = useEvents();
const navigation = useNavigation();
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    time: '',
    location: '',
    description: '',
    category: 'busking',
  });

  // 카테고리 목록
  const categories = {
  busking: { name: '버스킹', emoji: '🎨', color: '#8B5CF6' },
  concert: { name: '공연', emoji: '🎵', color: '#3B82F6' },
  exhibition: { name: '전시', emoji: '🏢', color: '#10B981' },
  trekking: { name: '트레킹', emoji: '🏔️', color: '#F59E0B' },
  theater: { name: '연극', emoji: '⭐', color: '#EF4444' },
  book: { name: '북클럽', emoji: '📚', color: '#8B5CF6' },
  yoga: { name: '웰니스', emoji: '⚠️', color: '#EC4899' },
  market: { name: '축제', emoji: '🔥', color: '#F97316' },
  workshop: { name: '워크샵', emoji: '🔧', color: '#06B6D4' },
  food: { name: '푸드', emoji: '🍽️', color: '#84CC16' },
};

  // 업데이트 필드
  const updateField = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // 등록 버튼 클릭
  const handleSubmit = async () => {
  // 유효성 검사
  if (!formData.title.trim()) {
    Alert.alert('오류', '이벤트 제목을 입력해주세요.');
    return;
  }
  if (!formData.date.trim()) {
    Alert.alert('오류', '날짜를 입력해주세요.');
    return;
  }
  if (!formData.location.trim()) {
    Alert.alert('오류', '장소를 입력해주세요.');
    return;
  }

  // 이벤트 추가
  console.log('addEvent 호출 전:', formData);
await addEvent(formData);
console.log('addEvent 호출 후');
  
  // 간단한 알림
  Alert.alert('등록 완료!', '이벤트가 등록되었습니다.');
  
  // 홈으로 이동
  
console.log('navigation 호출');
await new Promise(resolve => setTimeout(resolve, 100));
navigation.navigate('index');
console.log('navigation 호출 완료');
          }

  return (
    <ScrollView style={styles.container}>
      {/* 헤더 */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🎉 이벤트 등록</Text>
        <Text style={styles.headerSubtitle}>새로운 문화 이벤트를 등록해보세요!</Text>
      </View>

      <View style={styles.formContainer}>
        {/* 이벤트 제목 */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>📝 이벤트 제목 *</Text>
          <TextInput
            style={styles.textInput}
            placeholder="예: 강남 버스킹 모임"
            value={formData.title}
            onChangeText={(text) => updateField('title', text)}
            maxLength={50}
          />
        </View>

        {/* 날짜 */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>📅 날짜 *</Text>
          <TextInput
            style={styles.textInput}
            placeholder="예: 2025-08-25"
            value={formData.date}
            onChangeText={(text) => updateField('date', text)}
          />
        </View>

        {/* 시간 */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>⏰ 시간</Text>
          <TextInput
            style={styles.textInput}
            placeholder="예: 19:00-21:00"
            value={formData.time}
            onChangeText={(text) => updateField('time', text)}
          />
        </View>

        {/* 장소 */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>📍 장소 *</Text>
          <TextInput
            style={styles.textInput}
            placeholder="예: 강남 마루공원"
            value={formData.location}
            onChangeText={(text) => updateField('location', text)}
          />
        </View>

        {/* 카테고리 선택 */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>🏷️ 카테고리</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
            {Object.entries(categories).map(([key, category]) => (
              <TouchableOpacity
                key={key}
                style={[
                  styles.categoryButton,
                  {
                    backgroundColor: formData.category === key ? category.color : '#F3F4F6',
                    borderColor: category.color
                  }
                ]}
                onPress={() => updateField('category', key)}
              >
                <Text style={styles.categoryEmoji}>{category.emoji}</Text>
                <Text style={[
                  styles.categoryText,
                  { color: formData.category === key ? '#FFFFFF' : '#374151' }
                ]}>
                  {category.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* 설명 */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>💬 설명</Text>
          <TextInput
            style={[styles.textInput, styles.textArea]}
            placeholder="이벤트에 대한 간단한 설명을 입력해주세요..."
            value={formData.description}
            onChangeText={(text) => updateField('description', text)}
            multiline={true}
            numberOfLines={4}
            maxLength={200}
          />
        </View>

        {/* 등록 버튼 */}
        <TouchableOpacity 
  style={styles.submitButton} 
  onPress={handleSubmit}
>
  

  <Text style={styles.submitButtonText}>🎊 이벤트 등록하기</Text>
  </TouchableOpacity>
      </View>

      {/* 안내 문구 */}
      <View style={styles.infoBox}>
        <Text style={styles.infoText}>
          💡 등록된 이벤트는 목록과 지도에서 바로 확인할 수 있어요!
        </Text>
      </View>
    </ScrollView>
  );};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  formContainer: {
    padding: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  categoryButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 1,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '500',
  },
  submitButton: {
    backgroundColor: '#8B5CF6',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  header: {
    backgroundColor: '#8B5CF6',
    paddingTop: 50,
    paddingBottom: 20,
    alignItems: 'center',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: '#fff',
    fontSize: 16,
    opacity: 0.9,
  },
  infoBox: {
    backgroundColor: '#f0f0f0',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
});

export default EventRegisterScreen;

