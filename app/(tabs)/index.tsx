import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useEvents } from '../EventContext';

import { SignedIn, SignedOut, useAuth, useOAuth } from '@clerk/clerk-expo';

const API_URL = 'http://192.168.219.107:3000/events';

const categories = {
  all: { name: '전체', emoji: '🏙️' },
  busking: { name: '버스킹', emoji: '🎤' },
  concert: { name: '공연', emoji: '🎼' },
  exhibition: { name: '전시', emoji: '🎨' },
  trekking: { name: '트래킹', emoji: '🥾' },
  theater: { name: '연극', emoji: '🎭' },
  book: { name: '북클럽', emoji: '📚' },
  wellness: { name: '웰니스', emoji: '🧘' },
  festival: { name: '축제', emoji: '🎪' },
  workshop: { name: '워크샵', emoji: '🛠️' },
  food: { name: '푸드', emoji: '🍽️' }
};

// Google 로그인 컴포넌트
function SignInWithGoogle() {
  const { startOAuthFlow } = useOAuth({ strategy: 'oauth_google' });

  const handleGoogleSignIn = async () => {
    try {
      const { createdSessionId, setActive } = await startOAuthFlow();
      if (createdSessionId) {
        setActive!({ session: createdSessionId });
      }
    } catch (err) {
      console.error('OAuth error', err);
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 10 }}>모디맵</Text>
      <Text style={{ fontSize: 16, marginBottom: 30, textAlign: 'center' }}>
        즐겨찾기를 저장하려면 로그인이 필요합니다
      </Text>
      <TouchableOpacity
        onPress={handleGoogleSignIn}
        style={{
          backgroundColor: '#8B5FBF',
          paddingHorizontal: 30,
          paddingVertical: 15,
          borderRadius: 10,
        }}
      >
        <Text style={{ color: 'white', fontSize: 16, fontWeight: 'bold' }}>
          Google로 로그인
        </Text>
      </TouchableOpacity>
    </View>
  );
}

export default function HomeScreen() {
  const { events, setEvents } = useEvents();
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const params = useLocalSearchParams();
  const isFavoritesTab = params.tab === 'favorites';
 const [activeTab, setActiveTab] = useState(isFavoritesTab ? '즐겨찾기' : '목록');
  const [favorites, setFavorites] = useState([]);
  const router = useRouter();
  const { signOut } = useAuth();

  // 화면 포커스될 때마다 데이터 새로고침
  useFocusEffect(
    useCallback(() => {
      setActiveTab(isFavoritesTab ? '즐겨찾기' : '목록');
      
      const fetchData = async () => {
        try {
          console.log('API 호출 시작');
          const response = await fetch(API_URL);
          console.log('API 응답 상태:', response.status);
          const data = await response.json();
          console.log('API 응답 데이터:', data);
          console.log('받은 이벤트 개수:', data.events.length);

          setEvents(data.events || []);
          setLoading(false);

          // 즐겨찾기 로드 추가
          const favoriteIds = await AsyncStorage.getItem('favoriteEvents');
          const parsedIds = favoriteIds ? JSON.parse(favoriteIds) : [];
          setFavorites(parsedIds);
        } catch (error) {
          console.error('API 또는 즐겨찾기 불러오기 실패:', error);
          setLoading(false);
        }
      };
      
      fetchData();
    }, [])
  );

  const filteredEvents = isFavoritesTab
  ? events.filter(event => favorites.includes(event.id))
  : selectedCategory === 'all'
  ? events  
  : events.filter(event => event.category === selectedCategory);

  const handleTabPress = (tabName) => {
    if (tabName === '등록') {
      router.push('/EventRegister');
      return;
    }
    setSelectedCategory(tabName);
  };


const toggleFavorite = async (eventId) => {
  try {
    const favoriteIds = await AsyncStorage.getItem('favoriteEvents');
    const parsedIds = favoriteIds ? JSON.parse(favoriteIds) : [];
    
    let updatedIds;
    if (parsedIds.includes(eventId)) {
      updatedIds = parsedIds.filter(id => id !== eventId);
    } else {
      updatedIds = [...parsedIds, eventId];
    }
    
    await AsyncStorage.setItem('favoriteEvents', JSON.stringify(updatedIds));
    setFavorites(updatedIds);
  } catch (error) {
    console.error('즐겨찾기 저장 오류:', error);
  }
};

  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>🔄 데이터 로딩 중...</Text>
      </View>
    );
  }

  return (
    <>
    <SignedOut>
      <SignInWithGoogle />
    </SignedOut>
    
    <SignedIn>
      <View style={styles.container}>
  <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>{isFavoritesTab ? '즐겨찾기' : '모디맵'}</Text>
          <Text style={styles.headerSubtitle}>{isFavoritesTab ? '저장한 이벤트 목록' : '창원 문화지도'}</Text>
        </View>
        
        <TouchableOpacity onPress={() => signOut()} style={{ backgroundColor: 'rgba(255,255,255,0.3)', paddingHorizontal: 15, paddingVertical: 8, borderRadius: 5 }}>
          <Text style={{ color: 'white', fontSize: 14 }}>로그아웃</Text>
        </TouchableOpacity>
      </View>
   

      {/* 카테고리 탭 */}
      <ScrollView 
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryBar}
        contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 2 }}
      >
        {Object.entries(categories).map(([key, cat]) => {
          const active = selectedCategory === key;
          return (
            <TouchableOpacity
              key={key}
              onPress={() => setSelectedCategory(key)}
              style={[
                styles.categoryChip,
                active && styles.categoryChipActive,
              ]}
            >
              <Text style={[styles.categoryChipText, active && styles.categoryChipTextActive]}>
                {cat.emoji} {cat.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* 이벤트 목록 */}
      <ScrollView style={styles.eventsContainer}>
        <Text style={styles.eventsTitle}>
          총 {filteredEvents.length}개 이벤트
        </Text>
        
       {filteredEvents.map((event, index) => (
  <View key={event.id || index} style={styles.eventCard}>
    <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start'}}>
      <Text style={[styles.eventTitle, {flex: 1, marginRight: 10}]}>{event.title || '제목 없음'}</Text>
      <TouchableOpacity onPress={() => toggleFavorite(event.id)}>
        <Text style={{fontSize: 20}}>
          {favorites.includes(event.id) ? '❤️' : '🤍'}
        </Text>
      </TouchableOpacity>
    </View>
    
    <Text style={styles.eventCategory}>
      {categories[event.category]?.emoji || '📅'} {categories[event.category]?.name || event.category}
    </Text>
    <Text style={styles.eventLocation}>📍 {event.location || '위치 미정'}</Text>
    <Text style={styles.eventDate}>🗓️ {event.date || '날짜 미정'}</Text>
    {event.description && (
      <Text style={styles.eventDescription}>{event.description}</Text>
    )}
  </View>
))}
      </ScrollView>
      {/* 하단 네비게이션 바 */}
      <View style={styles.bottomNav}>
        <TouchableOpacity 
          style={[styles.navItem, activeTab === '목록' && styles.activeNavItem]}
          onPress={() => {
  router.replace('/');
  setSelectedCategory('all');
  setActiveTab('목록');
}}
        >
          <Text style={[styles.navIcon, activeTab === '목록' && styles.activeNavIcon]}>📋</Text>
          <Text style={[styles.navText, activeTab === '목록' && styles.activeNavText]}>목록</Text>
        </TouchableOpacity>
        
        
        <TouchableOpacity 
          style={[styles.navItem, activeTab === '즐겨찾기' && styles.activeNavItem]}
         onPress={() => {
  setSelectedCategory('all');
  // 즐겨찾기 모드 토글
  const newParams = isFavoritesTab ? {} : { tab: 'favorites' };
  router.setParams(newParams);
}}
        >
          <Text style={[styles.navIcon, activeTab === '즐겨찾기' && styles.activeNavIcon]}>❤️</Text>
          <Text style={[styles.navText, activeTab === '즐겨찾기' && styles.activeNavText]}>즐겨찾기</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.navItem]}
          onPress={() => handleTabPress('등록')}
        >
          <Text style={styles.navIcon}>➕</Text>
          <Text style={styles.navText}>등록</Text>
        </TouchableOpacity>
      </View>
    </View>
</SignedIn>
</>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#8B5FBF',  // 보라색 추가
    padding:20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
     color: 'white',
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',  // 약간 투명한 흰색
    textAlign: 'center',
    marginTop: 4,
  },
  bottomNav: {
  position: 'absolute',
  bottom: 0,  // 기존 탭 네비게이션 위에 표시
  left: 0,
  right: 0,
  flexDirection: 'row',
  justifyContent: 'space-around',
  backgroundColor: '#fff',
  borderTopWidth: 1,
  borderTopColor: '#e9ecef',
  paddingVertical: 5,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: -2 },
  shadowOpacity: 0.1,
  shadowRadius: 4,
  elevation: 5,
},
  loadingText: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 100,
    color: '#666',
  },
categoryBar: {
  backgroundColor: '#fff',     // 원래 흰색으로
  borderBottomWidth: 1,
  borderBottomColor: '#e9ecef',
  height: 70,
  maxHeight: 70,                   // 적당한 높이로 유지 (원하시는 높이)
},
  categoryChip: {
  paddingHorizontal: 16,
  paddingVertical: 2,         // 2로 유지하거나 원하는 값으로
  marginRight: 8,
  backgroundColor: '#f8f9fa', // 원래 색상으로
  borderRadius: 20,           // 원래 둥근 모양으로
  borderWidth: 1,             // 원래 얇은 테두리로
  borderColor: '#e9ecef',     // 원래 회색 테두리로
  alignItems: 'center',        // 세로 가운데 정렬
  justifyContent: 'center',    // 가로 가운데 정렬
},
  categoryChipActive: {
    backgroundColor: '#007bff',
    borderColor: '#007bff',
  },
  categoryChipText: {
    fontSize: 14,
    color: '#666',
  },
  categoryChipTextActive: {
    color: '#fff',
    fontWeight: 'bold',
  },
  eventsContainer: {
    flex: 1,
    padding: 16,
  },
  eventsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
  },
  eventCard: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e9ecef',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  eventTitle: {
  fontSize: 18,
  fontWeight: 'bold',
  color: '#333',
  flex: 1,
  marginRight: 10,
},
  eventCategory: {
    fontSize: 14,
    color: '#007bff',
    marginBottom: 4,
  },
  eventLocation: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  eventDate: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  eventDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  eventHeader: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 8,
  width: '100%',
  display: 'flex',
},
heartButton: {
  padding: 4,
},
heartIcon: {
  fontSize: 20,
},
});