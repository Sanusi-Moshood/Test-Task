import { theme } from '@/constants/theme';
import { Stack } from 'expo-router';
import { PaperProvider } from 'react-native-paper';
export default function RootLayout() {
  return (
    <PaperProvider theme={theme}>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#000000' },
        }}
      />
    </PaperProvider>
  );
}
