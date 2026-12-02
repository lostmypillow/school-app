import { Button, Host, Row, Text } from '@expo/ui';
import { useRouter, useSegments } from 'expo-router';
import { StyleSheet, View, useColorScheme } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FilterResponsive from '@/components/filter/FilterResponsive';

export function CustomAppbarHeader({ title }: { title: string }) {
  const router = useRouter();
  const segments = useSegments();
  const isRoot = (segments as string[]).length === 0;
  const isDark = useColorScheme() === 'dark';
  const insets = useSafeAreaInsets();

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  return (
    <View
      style={[
        styles.header,
        {
          paddingTop: insets.top,
          backgroundColor: isDark ? '#141218' : '#fef7ff',
          borderBottomColor: isDark ? '#49454f' : '#cac4d0',
        },
      ]}
    >
      <Host
        matchContents={{ vertical: true }}
        ignoreSafeArea="all"
        colorScheme={isDark ? 'dark' : 'light'}
        style={styles.titleHost}
      >
        <Row alignment="center" spacing={8} style={styles.titleRow}>
          {!isRoot ? (
            <Button variant="text" label="←" onPress={handleBack} />
          ) : null}
          <Text
            numberOfLines={1}
            textStyle={{
              fontSize: 20,
              fontWeight: '700',
            }}
          >
            {title}
          </Text>
        </Row>
      </Host>

      {title.includes('上課時間表') ? <FilterResponsive /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  titleHost: {
    flex: 1,
    minWidth: 0,
  },
  titleRow: {
    paddingVertical: 4,
  },
});
