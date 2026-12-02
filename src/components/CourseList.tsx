import {
  Button,
  Collapsible,
  Column,
  Host,
  Row,
  ScrollView,
  Spacer,
  Text,
} from '@expo/ui';
import React, { useState } from 'react';
import { Linking, useColorScheme, useWindowDimensions } from 'react-native';
import { Course } from '@/schema/courseFilterState';
import { useCourseFilter } from '@/store';

const weekReference: Record<string, string> = {
  sun: '週日',
  mons: '週一',
  tues: '週二',
  wed: '週三',
  thu: '週四',
  fri: '週五',
  sat: '週六',
};

const hourReference: Record<string, string> = {
  '1': '08:10 - 09:00',
  '2': '09:10 - 10:00',
  '3': '10:10 - 11:00',
  '4': '11:10 - 12:00',
  N: '12:10 - 13:00',
  '5': '13:10 - 14:00',
  '6': '14:10 - 15:00',
  '7': '15:10 - 16:00',
  '8': '16:10 - 17:00',
  '9': '17:10 - 18:00',
  A: '18:30 - 19:20',
  B: '19:20 - 20:10',
  C: '20:20 - 21:10',
  D: '21:10 - 22:00',
};

const generateReference = (obj: Course) => {
  let resultString = '';
  const targetKeys = ['sun', 'mons', 'tues', 'wed', 'thu', 'fri', 'sat'] as const;

  for (const key of targetKeys) {
    const val = (obj as unknown as Record<string, string | null>)[key];
    if (Object.hasOwn(obj, key) && val !== null && val !== undefined) {
      resultString += weekReference[key] + ' ';
      const sourceTimeString = val.split(' ');
      for (const timeSlot of sourceTimeString) {
        resultString += hourReference[timeSlot] + ', ';
      }
    }
  }

  if (resultString.endsWith(', ')) {
    resultString = resultString.slice(0, -2);
  }

  return resultString;
};

const comparison: Record<string, string> = {
  '○': '部訂共同必修',
  '△': '校訂共同必修',
  '☆': '共同選修',
  '●': '部訂專業必修',
  '▲': '校訂專業必修',
  '★': '專業選修',
};

function CourseItem({
  course,
  isSm,
  isDark,
}: {
  course: Course;
  isSm: boolean;
  isDark: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const timeRef = generateReference(course);
  const typeStr = comparison[course.course_type]
    ? ` • ${comparison[course.course_type]}`
    : '';
  const baseDescription = `${course.code ? course.code + ' • ' : ''}${course.credits ?? '0'} 學分${typeStr}`;
  const secondaryColor = isDark ? '#cac4d0' : '#49454f';
  const borderColor = isDark ? '#49454f' : '#e0dde5';
  const classroom = course.classroom?.replace(/[\r\n]+/g, ' ');

  const metadataParts = [
    baseDescription,
    course.instructor ? `教師: ${course.instructor}` : null,
    classroom ? `教室: ${classroom}` : null,
    timeRef !== '' ? `時間: ${timeRef}` : null,
    course.cross_discipline ? `跨領域: ${course.cross_discipline}` : null,
    course.experiment ? `實驗實習: ${course.experiment}` : null,
    course.language ? `授課語言: ${course.language}` : null,
    course.with_class ? `隨班附讀: ${course.with_class}` : null,
  ].filter(Boolean);

  if (isSm) {
    return (
      <Column
        spacing={6}
        style={{
          paddingVertical: 14,
          paddingHorizontal: 20,
          borderWidth: 1,
          borderColor,
          borderRadius: 10,
        }}
      >
        <Row alignment="center" spacing={8}>
          <Text textStyle={{ fontSize: 17, fontWeight: '700' }}>
            {course.name ?? 'Unnamed Course'}
          </Text>
          <Spacer flexible />
          {course.link ? (
            <Button
              variant="text"
              label="教學大綱與進度"
              onPress={() => Linking.openURL(course.link!)}
            />
          ) : null}
        </Row>

        <Text textStyle={{ fontSize: 14, color: secondaryColor }}>
          {metadataParts.join(' • ')}
        </Text>

        <Row alignment="center" spacing={12}>
          <Text textStyle={{ fontSize: 12, color: secondaryColor }}>
            {`已選: ${course.students_enrolled ?? '0'} | 退選: ${course.students_dropped ?? '0'}`}
          </Text>
          {course.notes ? (
            <Text textStyle={{ fontSize: 12 }}>
              {`備註: ${course.notes}`}
            </Text>
          ) : null}
        </Row>
      </Column>
    );
  }

  return (
    <Column
      style={{
        borderWidth: 1,
        borderColor,
        borderRadius: 10,
      }}
    >
      <Collapsible
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        label={`${course.name ?? 'Unnamed Course'} — ${baseDescription}`}
        labelStyle={{ fontSize: 15, fontWeight: '600' }}
      >
        <Column spacing={6}>
          {course.link ? (
            <Button
              variant="text"
              label="教學大綱與進度"
              onPress={() => Linking.openURL(course.link!)}
            />
          ) : null}

          {course.instructor ? (
            <Text textStyle={{ fontSize: 14 }}>
              {`教師: ${course.instructor}`}
            </Text>
          ) : null}

          {classroom ? (
            <Text textStyle={{ fontSize: 14 }}>{`教室: ${classroom}`}</Text>
          ) : null}

          {timeRef !== '' ? (
            <Text textStyle={{ fontSize: 14 }}>{`時間: ${timeRef}`}</Text>
          ) : null}

          {course.cross_discipline ? (
            <Text textStyle={{ fontSize: 14 }}>
              {`跨領域: ${course.cross_discipline}`}
            </Text>
          ) : null}

          {course.experiment ? (
            <Text textStyle={{ fontSize: 14 }}>
              {`實驗實習: ${course.experiment}`}
            </Text>
          ) : null}

          {course.language ? (
            <Text textStyle={{ fontSize: 14 }}>
              {`授課語言: ${course.language}`}
            </Text>
          ) : null}

          {course.with_class ? (
            <Text textStyle={{ fontSize: 14 }}>
              {`隨班附讀: ${course.with_class}`}
            </Text>
          ) : null}

          <Text textStyle={{ fontSize: 12, color: secondaryColor }}>
            {`已選: ${course.students_enrolled ?? '0'} | 退選: ${course.students_dropped ?? '0'}`}
          </Text>

          {course.notes ? (
            <Text textStyle={{ fontSize: 12 }}>
              {`備註: ${course.notes}`}
            </Text>
          ) : null}
        </Column>
      </Collapsible>
    </Column>
  );
}

export function CourseList() {
  const { width } = useWindowDimensions();
  const isSm = width >= 600;
  const isDark = useColorScheme() === 'dark';
  const courses = useCourseFilter((state) => state.courseData);

  return (
    <Host
      style={{ flex: 1, width: '100%' }}
      ignoreSafeArea="all"
      colorScheme={isDark ? 'dark' : 'light'}
    >
      <ScrollView style={{ width: '100%', height: '100%' }}>
        <Column spacing={8} style={{ padding: 12 }}>
          {courses.map((course: Course) => (
            <CourseItem
              key={course.id ?? course.code}
              course={course}
              isSm={isSm}
              isDark={isDark}
            />
          ))}
        </Column>
      </ScrollView>
    </Host>
  );
}
