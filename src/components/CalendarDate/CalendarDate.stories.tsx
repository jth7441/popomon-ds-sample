import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState, type ReactNode } from 'react';
import { CalendarDate } from './CalendarDate';
import { docs, docsOnly } from '../../lib/docs';
import { figmaDoc } from '../../lib/figma';

const { DocTable } = docs;

const meta = {
  title: 'Components/Calendar',
  component: CalendarDate,
  parameters: {
    docs: { description: { component: figmaDoc('달력 날짜 셀입니다. 모바일(40px)·PC 중간(66×48)·PC 큰 칸(142×130, 일정 목록 및 등록 버튼 포함)을 지원합니다.', '20054:7') } },
  },
  argTypes: { day: { control: { type: 'number', min: 1, max: 31 } } },
  args: { day: 12, device: 'mobile', selected: false, outside: false, hasData: false },
} satisfies Meta<typeof CalendarDate>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

const PLAN = [{ name: '인플루언서명', time: 'HH:MM' }, { name: '포포몬인플루언서', time: '11:30' }];

export const States: Story = {
  name: '전체 상태',
  parameters: docsOnly(
    '<CalendarDate device="mobile" day={1} selected hasData />\n<CalendarDate device="pcL" day={1} schedules={schedules} onAddSchedule={() => {}} />',
    'pcL은 마우스를 올리면 일정 등록 버튼이 나타납니다.',
  ),
  render: () => (
    <DocTable
      tight
      cols={['Default', '다른 달', '일정 있음', 'Selected', 'Selected · 일정 있음']}
      rows={[
        ...(['mobile', 'pcM'] as const).map((d): [string, ...ReactNode[]] => [
          d,
          <CalendarDate device={d} day={1} />,
          <CalendarDate device={d} day={30} outside />,
          <CalendarDate device={d} day={2} hasData />,
          <CalendarDate device={d} day={3} selected />,
          <CalendarDate device={d} day={4} selected hasData />,
        ]),
        [
          'pcL',
          <CalendarDate device="pcL" day={1} onAddSchedule={() => {}} />,
          <CalendarDate device="pcL" day={30} outside />,
          <CalendarDate device="pcL" day={2} schedules={PLAN} />,
          <CalendarDate device="pcL" day={3} selected />,
          <CalendarDate device="pcL" day={4} selected schedules={PLAN.slice(0, 1)} />,
        ],
      ]}
    />
  ),
};

export const MonthExample: Story = {
  name: '모바일 달력 예시',
  render: () => {
    const [sel, setSel] = useState(14);
    const days = Array.from({ length: 35 }, (_, i) => i - 2);
    return (
      <div className="w-[280px] font-sans">
        <div className="mb-2 grid grid-cols-7 text-center text-c1 text-text-tertiary">
          {['일', '월', '화', '수', '목', '금', '토'].map((d) => <span key={d}>{d}</span>)}
        </div>
        <div className="grid grid-cols-7">
          {days.map((d) => {
            const out = d < 1 || d > 31;
            const n = d < 1 ? 30 + d : d > 31 ? d - 31 : d;
            return <CalendarDate key={d} day={n} outside={out} selected={!out && sel === d} hasData={[5, 14, 22].includes(d)} onClick={() => setSel(d)} />;
          })}
        </div>
      </div>
    );
  },
};
