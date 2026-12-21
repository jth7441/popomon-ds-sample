import { useId, useState, type InputHTMLAttributes, type ReactNode } from 'react';
import { cn } from '../../lib/cn';

/* ---------- 표시 아이콘 ---------- */

const CHECK_ROUND = 'M7.5 12.2l3 3 6-6.4';

/** 라디오 동그라미(24×24). Figma `Radio` · `Select` type=Radio */
export function RadioMark({ checked, disabled }: { checked?: boolean; disabled?: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden className="shrink-0">
      {checked ? (
        <>
          <circle cx="12" cy="12" r="10" className={disabled ? 'fill-gray-200' : 'fill-purple-700'} />
          <circle cx="12" cy="12" r="4" className="fill-white" />
        </>
      ) : (
        <circle cx="12" cy="12" r="9" fill="none" strokeWidth="2" className={disabled ? 'stroke-gray-200' : 'stroke-border-secondary'} />
      )}
    </svg>
  );
}

export type CheckboxShape = 'round' | 'square' | 'simple';

/** 체크박스 모양(24×24). Figma `Checkbox` · `Select` type=Checkbox */
export function CheckboxMark({ checked, disabled, shape = 'round' }: { checked?: boolean; disabled?: boolean; shape?: CheckboxShape }) {
  const on = checked && !disabled;
  if (shape === 'simple') {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden className="shrink-0">
        <path d="M6.5 12.5l3.5 3.5 7.5-7.5" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          className={on ? 'stroke-purple-700' : disabled ? 'stroke-gray-200' : 'stroke-gray-350'} />
      </svg>
    );
  }
  const r = shape === 'round' ? 10 : 3;
  const [x, s] = shape === 'round' ? [2, 20] : [3, 18];
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden className="shrink-0">
      {on ? (
        <rect x={x} y={x} width={s} height={s} rx={r} className="fill-purple-700" />
      ) : (
        <rect x={x + 1} y={x + 1} width={s - 2} height={s - 2} rx={r - 1} fill="none" strokeWidth="2"
          className={disabled ? 'stroke-gray-200' : 'stroke-border-default'} />
      )}
      {(on || shape === 'round') && (
        <path d={CHECK_ROUND} fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          className={on ? 'stroke-white' : disabled ? 'stroke-gray-200' : 'stroke-gray-350'} />
      )}
    </svg>
  );
}

/* ---------- 입력 컨트롤 ---------- */

interface BaseProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /** 오른쪽 레이블. 비우면 아이콘만 */
  label?: ReactNode;
  /** 레이블 크기. Figma size=Large(16px, B1_16) · Medium(14px, B2_14). PC 폼은 large */
  size?: SelectionSize;
}

export type SelectionSize = 'large' | 'medium';
const LABEL_TEXT: Record<SelectionSize, string> = { large: 'text-web-b1', medium: 'text-web-b2 [&_svg]:size-[20px]' };

function Labeled({ id, label, disabled, checked, size = 'medium', children }: { id: string; label?: ReactNode; disabled?: boolean; checked?: boolean; size?: SelectionSize; children: ReactNode }) {
  return (
    <label
      htmlFor={id}
      className={cn('inline-flex items-center gap-1 font-sans', LABEL_TEXT[size], disabled ? 'cursor-not-allowed' : 'cursor-pointer',
        disabled ? 'text-text-tertiary' : checked ? 'text-text-primary' : 'text-text-secondary')}
    >
      {children}
      {label}
    </label>
  );
}

function useChecked(checked?: boolean, defaultChecked?: boolean) {
  const [own, setOwn] = useState(!!defaultChecked);
  return [checked ?? own, setOwn, checked !== undefined] as const;
}

/** 라디오 버튼. Figma `Radio`(1:40380). 같은 `name`끼리 하나만 선택됩니다(브라우저 기본 동작). */
export function Radio({ label, size = 'medium', disabled, id, className, ...rest }: BaseProps) {
  const auto = useId();
  const rid = id ?? auto;
  return (
    <span className={className}>
      <label
        htmlFor={rid}
        className={cn(
          'inline-flex items-center gap-1 font-sans',
          LABEL_TEXT[size],
          disabled ? 'cursor-not-allowed text-text-tertiary' : 'cursor-pointer text-text-secondary has-checked:text-text-primary',
        )}
      >
        <input id={rid} type="radio" className="peer sr-only" disabled={disabled} {...rest} />
        <span className="rounded-full peer-checked:hidden peer-focus-visible:outline-2 peer-focus-visible:outline-primary">
          <RadioMark disabled={disabled} />
        </span>
        <span className="hidden rounded-full peer-checked:inline peer-focus-visible:outline-2 peer-focus-visible:outline-primary">
          <RadioMark checked disabled={disabled} />
        </span>
        {label}
      </label>
    </span>
  );
}

export interface CheckboxProps extends BaseProps {
  /** round 동그라미 · square 네모 · simple 체크만 */
  shape?: CheckboxShape;
}

/** 체크박스. Figma `Checkbox`(1:40420) · `CheckboxLabel`(1:40449) */
export function Checkbox({ label, size = 'medium', shape = 'round', checked, defaultChecked, disabled, onChange, id, className, ...rest }: CheckboxProps) {
  const auto = useId();
  const [on, setOn, ctl] = useChecked(checked, defaultChecked);
  return (
    <span className={className}>
      <Labeled id={id ?? auto} label={label} size={size} disabled={disabled} checked={on}>
        <input id={id ?? auto} type="checkbox" className="peer sr-only" checked={ctl ? checked : on} disabled={disabled}
          onChange={(e) => { if (!ctl) setOn(e.target.checked); onChange?.(e); }} {...rest} />
        <span className="rounded-s peer-focus-visible:outline-2 peer-focus-visible:outline-primary">
          <CheckboxMark checked={on} disabled={disabled} shape={shape} />
        </span>
      </Labeled>
    </span>
  );
}

export interface ToggleSwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /** 스크린리더용 이름 */
  'aria-label'?: string;
}

/** 즉시 켜고 끄는 스위치(35×20). Figma `ToggleSwitch`(1:40405). 켜짐 Green-Positive */
export function ToggleSwitch({ checked, defaultChecked, disabled, onChange, className, ...rest }: ToggleSwitchProps) {
  const [on, setOn, ctl] = useChecked(checked, defaultChecked);
  return (
    <label className={cn('relative inline-flex', disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer', className)}>
      <input type="checkbox" role="switch" className="peer sr-only" checked={on} disabled={disabled}
        onChange={(e) => { if (!ctl) setOn(e.target.checked); onChange?.(e); }} {...rest} />
      <span className={cn('flex h-5 w-[35px] items-center rounded-full p-0.5 transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary',
        on ? 'bg-green-positive' : 'bg-border-secondary')}>
        <span className={cn('size-4 rounded-full bg-bg-white shadow-[0_1px_2px_rgb(0_0_0/0.15)] transition-transform', on && 'translate-x-[15px]')} />
      </span>
    </label>
  );
}
