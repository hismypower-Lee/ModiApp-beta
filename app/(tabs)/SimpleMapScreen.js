import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function SimpleMapScreen() {
  const [events, setEvents] = useState([]);
  
  useEffect(() => {
    // API에서 이벤트 데이터 가져오기
    fetch('https://modiapp-server-2025-db56-vercel-app.vercel.app/db.json')
      .then(response => response.json())
      .then(data => setEvents(data.events || []))
      .catch(error => console.error('데이터 로드 오류:', error));
  }, []);

  return (
    <View style={styles.container}>
      {/* 헤더 */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>내 주변 이벤트 지도</Text>
        <Text style={styles.headerSubtitle}>브라우저에서는 지도 미리보기</Text>
      </View>

      {/* 구글맵 영역 표시 */}
      <View style={styles.mapPlaceholder}>
        <Text style={styles.mapPlaceholderText}>🗺️ 구글맵 영역</Text>
        <Text style={styles.mapSubText}>브라우저에서는 지도 미리보기</Text>
      </View>

      {/* 이벤트 정보 */}
      <ScrollView style={styles.eventList}>
        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>📍 표시된 위치:</Text>
          <Text style={styles.infoItem}>🔵 내 위치: 창원시</Text>
          <Text style={styles.infoItem}>🔵 이벤트 총 3개 마커</Text>
          <Text style={styles.infoItem}>🔴 진해 벚꽃축제 축제체험 (0.01435777770229736)</Text>
          <Text style={styles.infoItem}>🔴 성산아트홀  음악콘서트 (0.8027499344539062)</Text>
        </View>

        <TouchableOpacity 
          style={styles.fullMapButton}
          onPress={() => {
            // 전체 지도 보기 기능 (나중에 구현)
            console.log('전체 지도 보기 클릭');
          }}
        >
          <Text style={styles.fullMapButtonText}>🗺️ 전체 지도 미리보기</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: '#8B5FBF',
    padding: 20,
    paddingTop: 40,
    alignItems: 'center',
  },
  headerTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    marginTop: 4,
  },
  mapPlaceholder: {
    height: 200,
    margin: 15,
    backgroundColor: '#e8f4fd',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#4ECDC4',
    borderStyle: 'dashed',
  },
  mapPlaceholderText: {
    fontSize: 24,
    color: '#4ECDC4',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  mapSubText: {
    fontSize: 14,
    color: '#666',
  },
  eventList: {
    flex: 1,
    padding: 15,
  },
  infoSection: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  infoItem: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    lineHeight: 20,
  },
  fullMapButton: {
    backgroundColor: '#4ECDC4',
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
  },
  fullMapButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});