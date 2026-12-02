import { View, useColorScheme } from 'react-native';
import { CourseList } from '@/components/CourseList';
import { CustomAppbarHeader } from '@/components/CustomAppbarHeader';
import { useCourseFilter } from '@/store';

export default function Browse() {
  const isDark = useColorScheme() === 'dark';
  const departmentYearName = useCourseFilter(
    (state) => state.departmentYearName
  );

  return (
    <View
      style={{
        flex: 1,
        width: '100%',
        backgroundColor: isDark ? '#141218' : '#fef7ff',
      }}
    >
      <CustomAppbarHeader
        title={
          departmentYearName ? `${departmentYearName} 上課時間表` : '上課時間表'
        }
      />

      <CourseList />
    </View>
  );
}
