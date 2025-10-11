// app/_layout.tsx
import { Stack } from 'expo-router';
// EventProvider를 쓰고 있다면 주석 해제하고 경로 확인하세요
// import { EventProvider } from '../contexts/EventContext';
import { ClerkLoaded, ClerkProvider } from '@clerk/clerk-expo';
import * as SecureStore from 'expo-secure-store';

// 토큰 안전하게 저장
const tokenCache = {
  async getToken(key: string) {
    try {
      return await SecureStore.getItemAsync(key);
    } catch (err) {
      return null;
    }
  },
  async saveToken(key: string, value: string) {
    try {
      return SecureStore.setItemAsync(key, value);
    } catch (err) {
      return;
    }
  },
};

// API 키 가져오기
// const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!;
// TODO: 환경변수로 변경 필요 (보안)
const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY || 'pk_test_ZW5hYmxpbmctY295b3RlLTYxLmNsZXJrLmFjY291bnRzLmRldiQ';

// if (!publishableKey) {
//  throw new Error('EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY가 없습니다!');
// }

export default function RootLayout() {
  return (
  <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
    <ClerkLoaded>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
      </Stack>
    </ClerkLoaded>
  </ClerkProvider>
);
}
