console.log('EventContext.js 파일 로드됨!');
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState } from 'react';

// Context 생성
const EventContext = createContext();

// Provider 컴포넌트
   
  export const EventProvider = ({ children }) => {
  console.log('EventProvider 컴포넌트 렌더링 시작!');
  console.log('children:', children);
  const [events, setEvents] = useState([]);

  const [favorites, setFavorites] = useState([2]);

  // 앱 시작시 저장된 데이터 불러오기
  useEffect(() => {
    console.log('EventContext useEffect 시작!');
  console.log('loadEvents 함수 존재 여부:', typeof loadEvents);
  console.log('loadFavorites 함수 존재 여부:', typeof loadFavorites);
    console.log('EventContext useEffect 시작!');
  loadEvents();
  loadFavorites();
}, []);

// API에서 이벤트 불러오기
const loadEvents = async () => {
  try {
   const response = await fetch('http://localhost:3001/events');
console.log('API 응답 상태:', response.status);
const apiEvents = await response.json();
console.log('API 응답 데이터:', apiEvents);
console.log('받은 이벤트 개수:', apiEvents.length);
setEvents(apiEvents);
console.log('setEvents 호출 완료!');
// 강제로 다시 설정
setTimeout(() => {
  console.log('1초 후 다시 setEvents 호출');
  setEvents(apiEvents);
}, 1000);
  } catch (error) {
    console.log('이벤트 불러오기 실패:', error);
  }
};

  // AsyncStorage에서 즐겨찾기 데이터 불러오기
  const loadFavorites = async () => {
  try {
    // 웹에서는 localStorage 사용
    const savedFavorites = localStorage.getItem('favorites');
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
      localStorage.setItem.setItem('events', JSON.stringify(newEvents));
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