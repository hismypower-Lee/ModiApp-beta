import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState } from 'react';

// Context 생성
const EventContext = createContext();

// Provider 컴포넌트
export const EventProvider = ({ children }) => {
  const [events, setEvents] = useState([
    // 기본 샘플 데이터 (기존 홈화면에 있던 것들)
    {
      id: 1,
      title: '창원 시민공원 버스킹',
      date: '2025-08-25',
      time: '19:00-21:00',
      location: '창원 시민공원',
      category: 'busking',
      description: '자유로운 버스킹 모임입니다.',
      isFavorite: false
    },
    {
      id: 2,
      title: '성산아트홀 클래식 콘서트',
      date: '2025-08-26',
      time: '20:00-22:00',
      location: '성산아트홀',
      category: 'concert',
      description: '클래식 음악의 아름다운 하모니',
      isFavorite: true
    }
  ]);

  const [favorites, setFavorites] = useState([2]);

  // 앱 시작시 저장된 데이터 불러오기
  useEffect(() => {
    //loadEvents();
    loadFavorites();
  }, []);

  // AsyncStorage에서 이벤트 데이터 불러오기
  const loadEvents = async () => {
    try {
      const savedEvents = await AsyncStorage.getItem('events');
      if (savedEvents) {
        setEvents(JSON.parse(savedEvents));
      }
    } catch (error) {
      console.log('이벤트 불러오기 실패:', error);
    }
  };

  // AsyncStorage에서 즐겨찾기 데이터 불러오기
  const loadFavorites = async () => {
    try {
      const savedFavorites = await AsyncStorage.getItem('favorites');
      if (savedFavorites) {
        setFavorites(JSON.parse(savedFavorites));
      }
    } catch (error) {
      console.log('즐겨찾기 불러오기 실패:', error);
    }
  };

  // 이벤트 데이터 저장
  const saveEvents = async (newEvents) => {
    try {
      await AsyncStorage.setItem('events', JSON.stringify(newEvents));
    } catch (error) {
      console.log('이벤트 저장 실패:', error);
    }
  };

  // 즐겨찾기 데이터 저장
  const saveFavorites = async (newFavorites) => {
    try {
      await AsyncStorage.setItem('favorites', JSON.stringify(newFavorites));
    } catch (error) {
      console.log('즐겨찾기 저장 실패:', error);
    }
  };

  // 새 이벤트 추가
  const addEvent = async (eventData) => {
    const newEvent = {
      id: Date.now(), // 간단한 ID 생성
      ...eventData,
      isFavorite: false
    };

    const updatedEvents = [...events, newEvent];
    setEvents(updatedEvents);
    await saveEvents(updatedEvents);
    
    console.log('✅ 새 이벤트 추가됨:', newEvent.title);
    return newEvent;
  };

  // 즐겨찾기 토글
  const toggleFavorite = async (eventId) => {
    const updatedFavorites = favorites.includes(eventId)
      ? favorites.filter(id => id !== eventId)
      : [...favorites, eventId];
    
    setFavorites(updatedFavorites);
    await saveFavorites(updatedFavorites);
  };

  // Context에서 제공할 값들
  const value = {
    events,
    favorites,
    addEvent,
    toggleFavorite,
    setEvents,
    setFavorites
  };

  return (
    <EventContext.Provider value={value}>
      {children}
    </EventContext.Provider>
  );
};

// Hook: Context 사용하기 쉽게 만들기
export const useEvents = () => {
  const context = useContext(EventContext);
  if (!context) {
    throw new Error('useEvents는 EventProvider 안에서 사용해야 합니다');
  }
  return context;
};

export default EventContext;