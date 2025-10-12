import { useContext, useRef, useState } from 'react';
import { ActivityIndicator, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { EventContext } from '../EventContext';

export default function MapScreen() {
  const { events } = useContext(EventContext);
  // 🔥 동적 import를 위한 state
  const [MapModule] = useState(() => {
    if (Platform.OS !== 'web') {
      return require('react-native-maps');
    }
    return null;
  });

  // 🔥 네이티브에서만 react-native-maps 로드

// 🔄 네이티브에서 MapModule 로딩 대기
if (Platform.OS !== 'web') {
  if (!MapModule) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#8B5CF6" />
        <Text style={{ marginTop: 10, color: '#666' }}>지도 로딩 중...</Text>
      </View>
    );
  }
}

  // 🌐 웹에서는 대체 화면 표시
  if (Platform.OS === 'web') {
    return (
      <View style={styles.webContainer}>
        <View style={styles.webContent}>
          <Text style={styles.webEmoji}>🗺️</Text>
          <Text style={styles.webTitle}>지도 기능은 모바일 앱에서만 사용 가능합니다</Text>
          <Text style={styles.webSubtitle}>
            📱 Expo Go 앱을 다운로드하여{'\n'}
            전체 기능을 이용해보세요!
          </Text>
          <View style={styles.webInfoBox}>
            <Text style={styles.webInfoText}>
              💡 모바일 앱에서는 창원시 문화 이벤트를{'\n'}
              지도에서 한눈에 확인할 수 있어요!
            </Text>
          </View>
        </View>
      </View>
    );
  }

  // 📱 앱에서만 실행되는 코드 (웹에서는 절대 실행 안 됨)
  // MapView를 여기서 동적으로 import
// 🔥 동적으로 로드된 MapModule 사용
  const MapView = MapModule.default;
  const Marker = MapModule.Marker;

  const mapRef = useRef(null);
  const scrollRef = useRef(null);
  const [selectedEvent, setSelectedEvent] = useState(null);

  // 🎯 초기 지도 중심 (창원시청 좌표)
  const initialRegion = {
    latitude: 35.2280,
    longitude: 128.6810,
    latitudeDelta: 0.05,
    longitudeDelta: 0.05,
  };

  // 📍 마커 클릭했을 때
  const handleMarkerPress = (event) => {
    setSelectedEvent(event.id);
  };

  // 📋 목록 클릭했을 때
  const handleEventPress = (event) => {
    setSelectedEvent(event.id);
    
    // 지도 중심을 해당 이벤트 위치로 이동
    if (mapRef.current && event.coordinates) {
      mapRef.current.animateToRegion({
        latitude: event.coordinates.latitude,
        longitude: event.coordinates.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }, 1000);
    }
  };

  // 🎨 카테고리별 마커 색상
  const getMarkerColor = (category) => {
    const colors = {
      'book': '#FF6B6B',
      'concert': '#4ECDC4',
      'exhibition': '#FFE66D',
      'workshop': '#A8E6CF',
      'festival': '#FF8B94',
      'market': '#C7CEEA',
      'sports': '#FFDAB9',
      'food': '#B4E7CE',
    };
    return colors[category] || '#8B8B8B';
  };

  return (
    <View style={styles.container}>
      {/* 🗺️ 지도 영역 (40%) */}
      <View style={styles.mapContainer}>
        <MapView
          ref={mapRef}
          style={styles.map}
          initialRegion={initialRegion}
          showsUserLocation={false}
          showsMyLocationButton={false}
        >
          {/* 📍 모든 이벤트 마커 표시 */}
          {events.map((event) => {
            if (!event.coordinates) return null;

            return (
              <Marker
                key={event.id}
                coordinate={event.coordinates}
                title={event.title}
                description={event.location}
                pinColor={getMarkerColor(event.category)}
                onPress={() => handleMarkerPress(event)}
              />
            );
          })}
        </MapView>

        {/* 지도 위 제목 오버레이 */}
        <View style={styles.mapHeader}>
          <Text style={styles.mapTitle}>🗺️ 창원 문화지도</Text>
          <Text style={styles.mapSubtitle}>📍 {events.length}개 이벤트</Text>
        </View>
      </View>

      {/* 📋 이벤트 목록 영역 (60%) */}
      <View style={styles.listContainer}>
        <Text style={styles.listTitle}>📋 문화 이벤트 목록</Text>
        
        <ScrollView 
          ref={scrollRef}
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
        >
          {events.map((event) => (
            <TouchableOpacity
              key={event.id}
              style={[
                styles.eventCard,
                selectedEvent === event.id && styles.eventCardSelected
              ]}
              onPress={() => handleEventPress(event)}
            >
              {/* 카테고리 아이콘 */}
              <View style={[styles.categoryBadge, { backgroundColor: getMarkerColor(event.category) }]}>
                <Text style={styles.categoryEmoji}>{event.emoji || '📍'}</Text>
              </View>

              {/* 이벤트 정보 */}
              <View style={styles.eventInfo}>
                <Text style={styles.eventTitle} numberOfLines={1}>
                  {event.title}
                </Text>
                <Text style={styles.eventDate}>
                  📅 {event.date} {event.time}
                </Text>
                <Text style={styles.eventLocation} numberOfLines={1}>
                  📍 {event.location}
                </Text>
              </View>

              {/* 선택 표시 */}
              {selectedEvent === event.id && (
                <View style={styles.selectedIndicator}>
                  <Text style={styles.selectedIcon}>✓</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },

  // 🗺️ 지도 스타일
  mapContainer: {
    height: '40%',
    position: 'relative',
  },
  map: {
    width: '100%',
    height: '100%',
  },
  mapHeader: {
    position: 'absolute',
    top: 10,
    left: 10,
    right: 10,
    backgroundColor: 'rgba(139, 92, 246, 0.95)',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  mapTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  mapSubtitle: {
    fontSize: 14,
    color: 'white',
    marginTop: 4,
  },

  // 📋 목록 스타일
  listContainer: {
    height: '60%',
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginTop: -20,
    paddingTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  scrollView: {
    flex: 1,
  },

  // 🎴 이벤트 카드 스타일
  eventCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    alignItems: 'center',
  },
  eventCardSelected: {
    borderColor: '#8B5CF6',
    borderWidth: 2,
    backgroundColor: '#F5F3FF',
  },
  categoryBadge: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  categoryEmoji: {
    fontSize: 24,
  },
  eventInfo: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  eventDate: {
    fontSize: 13,
    color: '#666',
    marginBottom: 2,
  },
  eventLocation: {
    fontSize: 13,
    color: '#8B5CF6',
  },
  selectedIndicator: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#8B5CF6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedIcon: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },

  // 🌐 웹용 스타일
  webContainer: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  webContent: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 40,
    alignItems: 'center',
    maxWidth: 500,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  webEmoji: {
    fontSize: 80,
    marginBottom: 20,
  },
  webTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 15,
  },
  webSubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 30,
  },
  webInfoBox: {
    backgroundColor: '#F5F3FF',
    borderRadius: 12,
    padding: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#8B5CF6',
  },
  webInfoText: {
    fontSize: 14,
    color: '#333',
    textAlign: 'center',
    lineHeight: 22,
  },
});