import type { ButtonHTMLAttributes } from 'react';
import { cn } from '../../lib/cn';
import { Icon } from '../Icon/Icon';

export type CalendarDateDevice = 'mobile' | 'pcM' | 'pcL';

export interface CalendarSchedule {
  name: string;
  time: string;
}

export interface CalendarDateProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** 날짜 숫자 */
  day: number | string;
  /** mobile 40×40 · pcM 66×48 · pcL 142×130 */
  device?: CalendarDateDevice;
  /** 선택됨 */
  selected?: boolean;
  /** 이전·다음 달 날짜(흐리게) */
  outside?: boolean;
  /** 일정 있음 표시(점). pcL에서는 schedules 목록으로 보여 줍니다 */
  hasData?: boolean;
  /** pcL 일정 목록 */
  schedules?: CalendarSchedule[];
  /** pcL 마우스를 올렸을 때 '방문 일정 등록' 버튼 */
  onAddSchedule?: () => void;
}

/** 달력 날짜 칸. Figma `Date`(20054:7) */
export function CalendarDate({
  day,
  device = 'mobile',
  selected,
  outside,
  hasData,
  schedules = [],
  onAddSchedule,
  className,
  ...rest
}: CalendarDateProps) {
  if (device === 'pcL') {
    return (
      <div
        className={cn(
          'group relative flex h-[130px] w-[142px] flex-col gap-4 rounded-s border bg-bg-white p-2 font-sans',
          selected ? 'border-2 border-primary p-[7px]' : outside ? 'border-gray-150' : 'border-border-default',
          className,
        )}
      >
        <div className="flex justify-end">
          <span
            className={cn(
              'rounded-s px-1 text-web-b2',
              selected ? 'bg-primary font-bold text-text-white' : outside ? 'text-text-tertiary' : 'text-text-primary',
            )}
          >
            {day}일
          </span>
        </div>
        {!outside && schedules.length > 0 && (
          <ul className="flex flex-col gap-1">
            {schedules.slice(0, 3).map((s, i) => (
              <li key={i} className="flex items-center justify-between gap-1 text-mo-c1">
                <span className="flex min-w-0 items-center gap-0.5 text-text-primary">
                  <i className="h-3.5 w-1 shrink-0 rounded-s bg-primary" />
                  <span className="truncate">{s.name}</span>
                </span>
                <span className="shrink-0 text-text-tertiary">{s.time}</span>
              </li>
            ))}
          </ul>
        )}
        {!outside && onAddSchedule && (
          <div className="absolute inset-0 hidden items-center justify-center rounded-s bg-black/20 group-hover:flex">
            <button
              type="button"
              onClick={onAddSchedule}
              className="flex h-[30px] w-[126px] items-center justify-center gap-0.5 rounded-s border border-border-default bg-bg-white text-web-b3 text-text-primary"
            >
              <Icon name="add" size={20} className="text-icon-primary" />
              방문 일정 등록
            </button>
          </div>
        )}
      </div>
    );
  }
  const pc = device === 'pcM';
  return (
    <button
      type="button"
      aria-pressed={selected}
      disabled={outside}
      className={cn(
        'relative flex flex-col items-center justify-center font-sans',
        pc ? 'h-12 w-[66px] text-web-b2' : 'size-10 text-web-b3',
        selected ? 'bg-primary text-text-white' : 'bg-bg-white',
        !selected && (outside ? 'text-text-tertiary' : 'text-text-primary hover:bg-bg-gray'),
        className,
      )}
      {...rest}
    >
      {day}
      {hasData && (
        <i
          className={cn(
            'absolute left-1/2 -translate-x-1/2 rounded-full',
            pc ? 'bottom-2 size-[5px]' : 'bottom-1.5 size-1',
            selected ? 'border border-white bg-primary' : 'bg-primary',
          )}
        />
      )}
    </button>
  );
}
