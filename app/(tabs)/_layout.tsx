import { IconSymbol } from '@/components/ui/IconSymbol';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Tabs } from 'expo-router';
import React from 'react';
import { EventProvider } from '../contexts/EventContext';


export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
  <EventProvider>
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="paperplane.fill" color={color} />,
        }}
      />
    <Tabs.Screen
  name="favorites"
  options={{
    href: "/index?tab=favorites",
    title: '즐겨찾기',
    tabBarIcon: ({ color }) => <IconSymbol size={28} name="heart.fill" color={color} />,
  }}
/>
      <Tabs.Screen 
  name="EventRegister"
  options={{
    href: null,
    title: '이벤트 등록',
    headerShown: false,
  }}
  
/>
<Tabs.Screen
  name="EventContext"
  options={{
    href: null,
    headerShown: false,
  }}
/>
   </Tabs>

  </EventProvider>
  );
}
