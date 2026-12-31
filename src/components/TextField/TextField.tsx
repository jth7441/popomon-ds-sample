import { forwardRef, useId, useRef, useState, type InputHTMLAttributes } from 'react';
import { cn } from '../../lib/cn';
import { Icon } from '../Icon/Icon';

export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** 필드 위 레이블 (Figma label=true) */
  label?: string;
  /** 검증 상태. error · success일 때 테두리·아이콘·도움말 색이 바뀝니다 */
  status?: 'default' | 'error' | 'success';
  /** 필드 아래 도움말 */
  helperText?: string;
  /** 오른쪽 펼침 화살표 (Figma style=input+select) */
  select?: boolean;
  /** 입력 중 지우기 버튼 표시 (Figma state=focus) */
  clearable?: boolean;
  /** X를 눌러 지웠을 때 실행할 동작 */
  onClear?: () => void;
}

/**
 * 입력 필드. Figma `TextField`(1:39422).
 * 상태: 기본 · 입력됨(filled) · 포커스(focus) · 비활성 · 오류 · 성공 / 레이블 유무 / 입력+선택형.
 */
export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, status = 'default', helperText, select, clearable = true, onClear, disabled, className, id, value, defaultValue, onChange, ...rest },
  ref,
) {
  const auto = useId();
  const inputId = id ?? auto;
  const inner = useRef<HTMLInputElement | null>(null);
  const [own, setOwn] = useState(String(defaultValue ?? ''));
  const controlled = value !== undefined;
  const val = controlled ? String(value) : own;
  const [focused, setFocused] = useState(false);
  const showClear = clearable && focused && !!val && !disabled && status === 'default' && !select;

  return (
    <div className={cn('flex w-[328px] max-w-full flex-col gap-1.5 font-sans', className)}>
      {label && (
        <label htmlFor={inputId} className="text-b3 font-bold text-text-primary">
          {label}
        </label>
      )}
      <div
        className={cn(
          'flex h-12 items-center gap-2 rounded-4 border px-[11px]',
          disabled ? 'border-border-default bg-bg-gray' : 'bg-bg-white',
          !disabled && status === 'error' && 'border-red-warning',
          !disabled && status === 'success' && 'border-green-positive',
          !disabled && status === 'default' && (focused ? 'border-border-active' : 'border-border-default'),
          select && rest.readOnly && !disabled && 'cursor-pointer [&>input]:cursor-pointer',
        )}
      >
        <input
          ref={(el) => {
            inner.current = el;
            if (typeof ref === 'function') ref(el);
            else if (ref) ref.current = el;
          }}
          id={inputId}
          disabled={disabled}
          aria-invalid={status === 'error' || undefined}
          aria-describedby={helperText ? `${inputId}-help` : undefined}
          value={val}
          onChange={(e) => {
            if (!controlled) setOwn(e.target.value);
            onChange?.(e);
          }}
          onFocus={(e) => {
            setFocused(true);
            rest.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            rest.onBlur?.(e);
          }}
          className={cn(
            'min-w-0 flex-1 bg-transparent text-b2 outline-none placeholder:text-text-secondary',
            disabled ? 'text-text-tertiary placeholder:text-text-tertiary' : 'text-text-primary',
          )}
          {...rest}
        />
        {showClear && (
          <button
            type="button"
            aria-label="입력 내용 지우기"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => {
              if (!controlled) setOwn('');
              onClear?.();
              inner.current?.focus();
            }}
            className="text-icon-tertiary"
          >
            <Icon name="Close_Circle" variant="filled" />
          </button>
        )}
        {status === 'error' && !disabled && <Icon name="report" className="text-red-warning" />}
        {status === 'success' && !disabled && <Icon name="Check_Circle" className="text-green-positive" />}
        {select && <Icon name="arrow-down" className="text-icon-secondary" />}
      </div>
      {helperText && (
        <p
          id={`${inputId}-help`}
          className={cn(
            'text-c1',
            status === 'error' ? 'text-red-warning' : status === 'success' ? 'text-green-positive' : 'text-text-secondary',
          )}
        >
          {helperText}
        </p>
      )}
    </div>
  );
});
