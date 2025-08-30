// app/_layout.tsx
import { Stack } from 'expo-router';
// EventProvider를 쓰고 있다면 주석 해제하고 경로 확인하세요
// import { EventProvider } from '../contexts/EventContext';

export default function RootLayout() {
  return (
    // <EventProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
      </Stack>
    // </EventProvider>
  );
}
