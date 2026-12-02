import { Column, Host, ScrollView, Text } from '@expo/ui';
import { useRouter } from 'expo-router';
import { View, useColorScheme, useWindowDimensions } from 'react-native';
import { CustomAppbarHeader } from '@/components/CustomAppbarHeader';

const GAP = 12;
const PADDING = 18;

export default function Index() {
  const router = useRouter();
  const isDark = useColorScheme() === 'dark';
  const { width: screenWidth } = useWindowDimensions();
  const isSm = screenWidth >= 600;

  return (
    <View
      style={{
        flex: 1,
        width: '100%',
        backgroundColor: isDark ? '#141218' : '#fef7ff',
      }}
    >
      <CustomAppbarHeader title="Demo 大學" />
      <Host
        style={{ flex: 1, width: '100%' }}
        ignoreSafeArea="all"
        colorScheme={isDark ? 'dark' : 'light'}
      >
        <ScrollView style={{ width: '100%', height: '100%' }}>
          <Column spacing={GAP} style={{ padding: PADDING }}>
            <Column
              onPress={() => router.push('/browse')}
              alignment="center"
              spacing={4}
              style={{
                width: isSm ? 200 : undefined,
                padding: 24,
                borderRadius: 12,
                borderWidth: 1,
                borderColor: isDark ? '#49454f' : '#e0dde5',
                backgroundColor: isDark ? '#211f26' : '#f7f2fa',
              }}
            >
              <Text textStyle={{ fontSize: 22, fontWeight: '600' }}>課程</Text>
              <Text
                textStyle={{
                  fontSize: 14,
                  color: isDark ? '#cac4d0' : '#49454f',
                }}
              >
                課程查詢
              </Text>
            </Column>
          </Column>
        </ScrollView>
      </Host>
    </View>
  );
}
