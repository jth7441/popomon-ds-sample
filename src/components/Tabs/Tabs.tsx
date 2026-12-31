import { useState, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cn } from '../../lib/cn';

export interface TabProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
  /** flex 글자 폭 · full 균등 분할 */
  tabStyle?: 'flex' | 'full';
  /** 글자 뒤 숫자 (Figma showCount) */
  count?: number;
  /** 주황 알림 점 (Figma noti) */
  noti?: boolean;
  children: ReactNode;
}

/** 탭 하나. Figma `Tabs`(1:38854) */
export function Tab({ selected, tabStyle = 'flex', count, noti, children, className, ...rest }: TabProps) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={selected}
      className={cn(
        'relative inline-flex h-[38px] shrink-0 items-center justify-center font-sans text-[16px] leading-[22px] font-semibold whitespace-nowrap',
        'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand',
        tabStyle === 'flex' ? 'px-[18px]' : 'flex-1 px-0',
        selected ? 'text-text-primary' : 'text-text-secondary hover:text-text-primary',
        tabStyle === 'full' && (selected ? 'shadow-[inset_0_-2px_0_var(--color-text-primary)]' : 'shadow-[inset_0_-1px_0_var(--color-border-default)]'),
        className,
      )}
      {...rest}
    >
      <span className={cn('relative py-2', selected && tabStyle === 'flex' && 'shadow-[inset_0_-2px_0_var(--color-text-primary)]')}>
        {children}
        {count !== undefined && ` ${count}`}
        {noti && <i aria-label="새 소식" className="absolute top-2 -right-1 size-[3px] rounded-full bg-orange-noti" />}
      </span>
    </button>
  );
}

export interface TabItem {
  value: string;
  label: ReactNode;
  count?: number;
  noti?: boolean;
}

export interface TabGroupProps {
  /** 탭 목록 */
  items: TabItem[];
  /** 지금 선택된 탭을 코드에서 직접 정할 때 */
  value?: string;
  /** 처음에 선택되어 있을 탭. 비우면 첫 번째 탭 */
  defaultValue?: string;
  /** 탭을 눌렀을 때 실행할 동작 */
  onChange?: (value: string) => void;
  /** flex 글자 폭 · full 균등 분할 */
  tabStyle?: 'flex' | 'full';
  /** 추가 스타일 */
  className?: string;
  /** 화면을 읽어 주는 프로그램이 읽는 이름 */
  'aria-label'?: string;
}

/** 탭 묶음(2~5개, 높이 38). Figma `TabGroup`(1:38916) */
export function TabGroup({ items, value, defaultValue, onChange, tabStyle = 'flex', className, ...aria }: TabGroupProps) {
  const [own, setOwn] = useState(defaultValue ?? items[0]?.value);
  const cur = value ?? own;
  return (
    <div role="tablist" aria-label={aria['aria-label']} className={cn('flex h-[38px] w-full overflow-x-auto bg-bg-white [scrollbar-width:none] [&::-webkit-scrollbar]:hidden', tabStyle === 'flex' && 'pl-5', className)}>
      {items.map((it, i) => (
        <Tab
          key={it.value}
          tabStyle={tabStyle}
          selected={it.value === cur}
          count={it.count}
          noti={it.noti}
          className={tabStyle === 'flex' && i === 0 ? 'pl-0' : undefined}
          onClick={() => {
            if (value === undefined) setOwn(it.value);
            onChange?.(it.value);
          }}
        >
          {it.label}
        </Tab>
      ))}
    </div>
  );
}

export interface SegmentedControlProps {
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  className?: string;
  'aria-label'?: string;
}

/**
 * 2~4칸 세그먼트 컨트롤(높이 48). Figma `SegmentedControl`(1:38993) · 칸 하나는 `TabItem`(1:38980).
 * 양 끝 칸만 모서리가 둥급니다(6px).
 */
export function SegmentedControl({ items, value, defaultValue, onChange, className, ...aria }: SegmentedControlProps) {
  const [own, setOwn] = useState(defaultValue ?? items[0]?.value);
  const cur = value ?? own;
  return (
    <div role="tablist" aria-label={aria['aria-label']} className={cn('flex w-[328px] max-w-full', className)}>
      {items.map((it, i) => {
        const on = it.value === cur;
        return (
          <button
            key={it.value}
            type="button"
            role="tab"
            aria-selected={on}
            onClick={() => {
              if (value === undefined) setOwn(it.value);
              onChange?.(it.value);
            }}
            className={cn(
              'relative -ml-px flex h-12 flex-1 items-center justify-center border px-4 font-sans text-b2 first:ml-0',
              'focus-visible:z-20 focus-visible:outline-2 focus-visible:outline-brand',
              i === 0 && 'rounded-l-[6px]',
              i === items.length - 1 && 'rounded-r-[6px]',
              on ? 'z-10 border-purple-700 text-purple-700' : 'border-border-default bg-bg-white text-text-secondary hover:text-text-primary',
            )}
          >
            {it.label}
          </button>
        );
      })}
    </div>
  );
}
