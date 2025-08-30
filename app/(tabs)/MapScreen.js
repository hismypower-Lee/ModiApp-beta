import { useEffect, useState } from 'react';
import { Alert, Linking, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const MapScreen = () => {

  const [selectedEvent, setSelectedEvent] = useState(null);
  const [selectedMapCategory, setSelectedMapCategory] = useState('all');

  
  // 창원지 문화 이벤트들
  const [events, setEvents] = useState([]);

useEffect(() => {
  fetch('https://modiapp-server-2025-do5r.vercel.app/db.json')
    .then(response => response.json())
    .then(data => setEvents(data.events));
}, []);

  // ✅ 추가: 카테고리 데이터
  const categories = {
    all: { name: '전체', emoji: '🗺️' },
    busking: { name: '버스킹', emoji: '🎸' },
    concert: { name: '공연', emoji: '🎼' },
    exhibition: { name: '전시', emoji: '📸' },
    trekking: { name: '트레킹', emoji: '🥾' },
    theater: { name: '연극', emoji: '🎭' },
    book: { name: '북클럽', emoji: '📚' },
    wellness: { name: '웰니스', emoji: '🧘' },
    festival: { name: '축제', emoji: '🎪' },
    workshop: { name: '워크샵', emoji: '🎨' },
    food: { name: '푸드', emoji: '🍴' }
  };

  // ✅ 추가: 필터링 로직
  const filteredEvents = selectedMapCategory === 'all' 
    ? events 
    : events.filter(event => event.category === selectedMapCategory);

  const openInGoogleMaps = (coordinates, title) => {
  if (Platform.OS === 'ios') {
    // iOS에서는 Apple Maps 또는 Google Maps 앱 호출
    const appleUrl = `maps://maps.apple.com/?q=${encodeURIComponent(title)}&ll=${coordinates}`;
    const googleUrl = `comgooglemaps://?q=${coordinates}&center=${coordinates}&zoom=14`;
    
    Alert.alert(
      '지도 앱 선택',
      title + '의 위치를 확인하시겠습니까?',
      [
        { text: '취소', style: 'cancel' },
        { text: 'Apple 지도', onPress: () => { 
          Linking.openURL(appleUrl).catch(() => {
            // Apple Maps가 안 되면 웹 Google Maps
            const webUrl = `https://www.google.com/maps/search/?api=1&query=${coordinates}`;
            Linking.openURL(webUrl);
          });
        }},
        { text: 'Google 지도', onPress: () => { 
          Linking.openURL(googleUrl).catch(() => {
            // Google Maps 앱이 안 되면 웹 Google Maps
            const webUrl = `https://www.google.com/maps/search/?api=1&query=${coordinates}`;
            Linking.openURL(webUrl);
          });
        }}
      ]
    );
  } else {
    // 웹에서는 새 창으로 Google Maps
    const url = `https://www.google.com/maps/search/?api=1&query=${coordinates}`;
    window.open(url, "_blank");
  }
};

  return (
    <View style={styles.container}>
      {/* 지도 헤더 */}
      <View style={styles.mapHeader}>
        <Text style={styles.mapTitle}>🗺️ 창원 문화지도</Text>
        <Text style={styles.mapSubtitle}>문화 이벤트 위치를 확인하세요</Text>
      </View>

      {/* ✅ 추가: 카테고리 필터 버튼들 */}
      <ScrollView 
        horizontal 
        style={styles.categoryContainer}
        showsHorizontalScrollIndicator={false}
      >
        {Object.entries(categories).map(([key, category]) => (
          <TouchableOpacity
            key={key}
            style={[
              styles.categoryButton,
              selectedMapCategory === key && styles.activeCategoryButton
            ]}
            onPress={() => setSelectedMapCategory(key)} // 👈 핵심: 필터링 이벤트
          >
            <Text style={styles.categoryEmoji}>{category.emoji}</Text>
            <Text 
              style={[
                styles.categoryText,
                selectedMapCategory === key && styles.activeCategoryText
              ]}
            >
              {category.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* 지도 영역 (Google Maps Embed) */}
      <View style={styles.mapContainer}>
        <View style={{ height: 80, backgroundColor: '#E8F5E8', justifyContent: 'center', alignItems: 'center', borderRadius: 12 }}>
          <Text style={{ fontSize: 20, color: '#4A90E2', fontWeight: 'bold' }}>🗺️ 창원 지역 지도</Text>
          <Text style={{ fontSize: 14, color: '#666', marginTop: 8 }}>문화 이벤트 위치를 확인하세요</Text>
        </View>
      </View>

      {/* 이벤트 목록 */}
      <ScrollView style={styles.eventsContainer}>
        <Text style={styles.eventsTitle}>📍 문화 이벤트 위치</Text>
        
        {filteredEvents.map((event) => ( // 👈 핵심: 필터링된 이벤트만 표시
          <TouchableOpacity
            key={event.id}
            style={styles.eventCard}
            onPress={() => openInGoogleMaps(event.coordinates, event.title)}
          >
            <View style={styles.eventHeader}>
              <Text style={styles.eventEmoji}>{event.emoji}</Text>
              <View style={styles.eventInfo}>
                <Text style={styles.eventTitle}>{event.title}</Text>
                <Text style={styles.eventDate}>{event.date}</Text>
                <Text style={styles.eventLocation}>{event.location}</Text>
                <Text style={styles.eventDescription}>{event.description}</Text>
              </View>
              <View style={styles.favoriteButton}>
                <Text style={styles.favoriteIcon}>❤️</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5'
  },
  mapHeader: {
    backgroundColor: '#8B5FBF',
    padding: 20,
    alignItems: 'center'
  },
  mapTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5
  },
  mapSubtitle: {
    fontSize: 16,
    color: 'white',
    opacity: 0.9
  },
  
  // ✅ 추가: 카테고리 버튼 스타일들
  categoryContainer: {
    backgroundColor: 'white',
    paddingVertical: 15,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0'
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 8,
    marginHorizontal: 5,
    borderRadius: 20,
    backgroundColor: '#F8F9FA',
    borderWidth: 1,
    borderColor: '#E9ECEF'
  },
  activeCategoryButton: {
    backgroundColor: '#8B5FBF',
    borderColor: '#8B5FBF'
  },
  categoryEmoji: {
    fontSize: 16,
    marginRight: 5
  },
  categoryText: {
    fontSize: 14,
    color: '#495057',
    fontWeight: '500'
  },
  activeCategoryText: {
    color: 'white',
    fontWeight: 'bold'
  },
  
  mapContainer: {
    margin: 15
  },
  eventsContainer: {
    flex: 1,
    paddingHorizontal: 15
  },
  eventsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333'
  },
  eventCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4
  },
  eventHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start'
  },
  eventEmoji: {
    fontSize: 24,
    marginRight: 12
  },
  eventInfo: {
    flex: 1
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4
  },
  eventDate: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2
  },
  eventLocation: {
    fontSize: 14,
    color: '#8B5FBF',
    fontWeight: '500',
    marginBottom: 4
  },
  eventDescription: {
    fontSize: 13,
    color: '#777',
    lineHeight: 18
  },
  favoriteButton: {
    padding: 8
  },
  favoriteIcon: {
    fontSize: 18
  }
});

export default MapScreen;