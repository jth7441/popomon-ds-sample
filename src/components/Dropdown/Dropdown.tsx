import { useEffect, useId, useRef, useState } from 'react';
import { cn } from '../../lib/cn';
import { Icon } from '../Icon/Icon';

export interface DropdownOption {
  value: string;
  label: string;
}

export interface DropdownProps {
  /** 목록에 나오는 항목 */
  options: DropdownOption[];
  /** 지금 선택된 항목을 코드에서 직접 정할 때 */
  value?: string;
  defaultValue?: string;
  /** 항목을 골랐을 때 실행할 동작 */
  onChange?: (value: string) => void;
  /** 아무것도 고르지 않았을 때 보이는 글자 */
  placeholder?: string;
  /** 처음부터 펼친 상태로 보여 주기(문서용) */
  defaultOpen?: boolean;
  /** 추가 스타일 */
  className?: string;
  /** 화면을 읽어 주는 프로그램이 읽는 이름 */
  'aria-label'?: string;
}

function useOutside(ref: React.RefObject<HTMLElement | null>, onOut: () => void) {
  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onOut();
    };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, [ref, onOut]);
}

/** 드롭다운 메뉴. Figma `Dropdown`(19991:641)의 Off(닫힘)·Open(열림) 상태 */
export function Dropdown({ options, value, defaultValue, onChange, placeholder = '선택', defaultOpen, className, ...aria }: DropdownProps) {
  const [open, setOpen] = useState(!!defaultOpen);
  const [own, setOwn] = useState(defaultValue);
  const cur = value ?? own;
  const box = useRef<HTMLDivElement>(null);
  const listId = useId();
  useOutside(box, () => setOpen(false));
  const sel = options.find((o) => o.value === cur);
  const pick = (v: string) => {
    if (value === undefined) setOwn(v);
    onChange?.(v);
    setOpen(false);
  };
  return (
    <div ref={box} className={cn('relative w-[150px] font-sans', className)}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={aria['aria-label']}
        onClick={() => setOpen((o) => !o)}
        className={cn(
          'flex h-12 w-full items-center justify-between gap-1 rounded-4 border border-border-default bg-bg-white px-[15px] py-3 text-b2 text-text-primary',
          open && 'invisible',
        )}
      >
        <span className="truncate">{sel?.label ?? placeholder}</span>
        <Icon name="arrow-down" className="text-icon-secondary" />
      </button>
      {open && (
        <ul
          id={listId}
          role="listbox"
          className="absolute top-0 left-0 z-10 w-full overflow-hidden rounded-4 border border-border-default bg-bg-white"
        >
          {(sel ? [sel, ...options.filter((o) => o !== sel)] : options).map((o) => {
            const on = o.value === cur;
            return (
              <li
                key={o.value}
                role="option"
                aria-selected={on}
                tabIndex={0}
                onClick={() => pick(o.value)}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && pick(o.value)}
                className={cn(
                  // Figma는 46px 칸의 테두리가 1px씩 겹칩니다. 여기서는 선을 한 번만 그려 같은 높이로 맞춥니다
                  'flex h-[45px] cursor-pointer items-center border-b border-border-default px-[15px] text-b2 last:h-11 last:border-b-0',
                  on ? 'bg-purple-50 font-bold text-purple-700' : 'text-text-secondary hover:bg-bg-gray',
                )}
              >
                {o.label}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export interface MoreMenuProps {
  items: DropdownOption[];
  onSelect?: (value: string) => void;
  defaultOpen?: boolean;
  className?: string;
}

/** 더보기(⋮) 메뉴. Figma `Dropdown` state=More */
export function MoreMenu({ items, onSelect, defaultOpen, className }: MoreMenuProps) {
  const [open, setOpen] = useState(!!defaultOpen);
  const box = useRef<HTMLDivElement>(null);
  useOutside(box, () => setOpen(false));
  return (
    <div ref={box} className={cn('relative inline-flex flex-col items-end gap-1.5 font-sans', className)}>
      <button type="button" aria-label="더보기" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="text-icon-secondary">
        <Icon name="more" />
      </button>
      {open && (
        <ul role="menu" className="absolute top-[30px] right-0 z-10 w-[140px] overflow-hidden rounded-4 bg-bg-white outline outline-border-default">
          {items.map((it) => (
            <li
              key={it.value}
              role="menuitem"
              tabIndex={0}
              onClick={() => {
                onSelect?.(it.value);
                setOpen(false);
              }}
              className="flex h-[46px] cursor-pointer items-center px-3 text-b2 text-text-primary hover:bg-bg-gray"
            >
              {it.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
