import { Column, Row } from '@expo/ui';
import { useEffect } from 'react';
import { useWindowDimensions } from 'react-native';
import FilterDropdown from '@/components/filter/FilterDropdown';
import { useCourseFilter } from '@/store';
import { SemesterItem } from '@/schema/semesterItem';
import { DepartmentItem } from '@/schema/departmentItem';
import { DepartmentYearItem } from '@/schema/departmentYearItem';
import { CourseFilterState } from '@/schema/courseFilterState';

export function FilterBase() {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 768;

  const departmentData: DepartmentItem[] = useCourseFilter(
    (state) => state.departmentData
  );
  const departmentYearData: DepartmentYearItem[] = useCourseFilter(
    (state: CourseFilterState) => state.departmentYearData
  );
  const semesterYearData: SemesterItem[] = useCourseFilter(
    (state) => state.semesterYearData
  );
  const loadSemesterYearData = useCourseFilter(
    (state: CourseFilterState) => state.loadSemesterYearData
  );
  const fetchDepartments = useCourseFilter(
    (state: CourseFilterState) => state.fetchDepartments
  );

  useEffect(() => {
    (async () => {
      await loadSemesterYearData();
      await fetchDepartments();
    })();
  }, [loadSemesterYearData, fetchDepartments]);

  const content = (
    <>
      <FilterDropdown label="學期:" data={semesterYearData} />
      <FilterDropdown label="系所:" data={departmentData} />
      <FilterDropdown label="年級:" data={departmentYearData} />
    </>
  );

  if (isDesktop) {
    return (
      <Row alignment="center" spacing={4}>
        {content}
      </Row>
    );
  }

  return <Column spacing={4}>{content}</Column>;
}
