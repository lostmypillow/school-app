import { Picker, Row, Spacer, Text } from '@expo/ui';
import { useWindowDimensions } from 'react-native';
import { useCourseFilter } from '@/store';
import { SemesterItem } from '@/schema/semesterItem';
import { DepartmentItem } from '@/schema/departmentItem';
import { DepartmentYearItem } from '@/schema/departmentYearItem';

type FilterDropdownProps =
  | { label: '學期:'; data: SemesterItem[] }
  | { label: '系所:'; data: DepartmentItem[] }
  | { label: '年級:'; data: DepartmentYearItem[] };

export default function FilterDropdown(props: FilterDropdownProps) {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 768;

  const filteredValue = useCourseFilter((state) => {
    if (props.label === '學期:') return state.semesterYear;
    if (props.label === '系所:') return state.department;
    return state.departmentYear;
  });

  const setFilteredValue = useCourseFilter((state) => {
    if (props.label === '學期:') return state.setSemesterYear;
    if (props.label === '系所:') return state.setDepartment;
    return state.setDepartmentYear;
  });

  const setDepartmentYearName = useCourseFilter(
    (state) => state.setDepartmentYearName
  );

  const placeholderLabel = `選擇${props.label.replace(':', '')}`;

  const handleValueChange = (value: string) => {
    if (!value) return;
    if (props.label === '年級:') {
      const selected = props.data.find((d) => d.id === value);
      if (selected) {
        setDepartmentYearName(selected.name);
      }
    }
    setFilteredValue(value);
  };

  return (
    <Row
      alignment="center"
      spacing={8}
      style={{
        paddingHorizontal: isDesktop ? 6 : 12,
        paddingVertical: isDesktop ? 0 : 6,
      }}
    >
      <Text textStyle={{ fontSize: 15, fontWeight: '600' }}>
        {props.label}
      </Text>
      {!isDesktop && <Spacer flexible />}
      <Picker
        selectedValue={filteredValue}
        onValueChange={handleValueChange}
        enabled={props.data.length > 0}
      >
        <Picker.Item label={placeholderLabel} value="" />
        {props.data.map((item) => (
          <Picker.Item
            key={item.id}
            label={
              'name' in item
                ? item.name
                : `${item.year} 年 | 第 ${item.sem} 學期`
            }
            value={item.id}
          />
        ))}
      </Picker>
    </Row>
  );
}
