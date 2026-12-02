import { BottomSheet, Button, Column, Host, Row, Spacer, Text } from '@expo/ui';
import { useState } from 'react';
import { useColorScheme, useWindowDimensions } from 'react-native';
import { FilterBase } from '@/components/filter/FilterBase';

export default function FilterResponsive() {
  const [visible, setVisible] = useState(true);
  const isDark = useColorScheme() === 'dark';
  const { width } = useWindowDimensions();
  const isDesktop = width >= 768;

  const showModal = () => setVisible(true);
  const hideModal = () => setVisible(false);

  if (isDesktop) {
    return (
      <Host
        matchContents
        ignoreSafeArea="all"
        colorScheme={isDark ? 'dark' : 'light'}
      >
        <FilterBase />
      </Host>
    );
  }

  return (
    <>
      <Host
        matchContents
        ignoreSafeArea="all"
        colorScheme={isDark ? 'dark' : 'light'}
      >
        <Button variant="outlined" label="篩選" onPress={showModal} />
      </Host>

      <BottomSheet
        isPresented={visible}
        onDismiss={hideModal}
        showDragIndicator
        containerColor={isDark ? '#1c1b1f' : '#ffffff'}
      >
        <Column spacing={12} style={{ paddingBottom: 16 }}>
          <Row alignment="center" spacing={8}>
            <Text textStyle={{ fontSize: 20, fontWeight: '700' }}>
              篩選條件
            </Text>
            <Spacer flexible />
            <Button variant="text" label="關閉" onPress={hideModal} />
          </Row>
          <FilterBase />
        </Column>
      </BottomSheet>
    </>
  );
}
