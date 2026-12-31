import { useEffect, useId, useRef, type ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { Icon } from '../Icon/Icon';

export interface PopupProps {
  /** 제목(1줄 권장) */
  title: ReactNode;
  /** 본문(2줄 권장) */
  description?: ReactNode;
  /** 확인 버튼 글자 */
  confirmLabel?: string;
  /** 취소 버튼 글자. 주면 버튼 2개(Figma buttons=two) */
  cancelLabel?: string;
  /** 확인 버튼을 눌렀을 때 실행할 동작 */
  onConfirm?: () => void;
  /** 취소 버튼을 눌렀을 때 실행할 동작 */
  onCancel?: () => void;
  /** 오른쪽 위 닫기(X) */
  onClose?: () => void;
  /** 확인 버튼을 보라색으로 강조(2버튼일 때 기본 true) */
  emphasizeConfirm?: boolean;
  /** 화면 위에 띄우기. false면 그 자리에 그립니다(문서용) */
  modal?: boolean;
  /** 켜면 팝업이 보이고, 끄면 사라집니다 */
  open?: boolean;
  /** 추가 스타일 */
  className?: string;
}

/** 확인 팝업(폭 295, 모서리 16). Figma `Popup`(1:40498) · `popup/Variant3`(9002:26748) */
export function Popup({
  title,
  description,
  confirmLabel = '확인',
  cancelLabel,
  onConfirm,
  onCancel,
  onClose,
  emphasizeConfirm,
  modal = true,
  open = true,
  className,
}: PopupProps) {
  const tid = useId();
  const did = useId();
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!modal || !open) return;
    box.current?.focus();
    const h = (e: KeyboardEvent) => e.key === 'Escape' && (onClose ?? onCancel)?.();
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [modal, open, onClose, onCancel]);
  if (!open) return null;
  const two = !!cancelLabel;
  const strong = emphasizeConfirm ?? two;
  const card = (
    <div
      ref={box}
      role={modal ? 'dialog' : undefined}
      aria-modal={modal || undefined}
      aria-labelledby={tid}
      aria-describedby={description ? did : undefined}
      tabIndex={-1}
      className={cn('relative flex w-[295px] flex-col gap-8 overflow-hidden rounded-16 bg-bg-white font-sans outline-none', className)}
    >
      <div className="flex flex-col gap-[5px] px-4 pt-10 text-center">
        <h2 id={tid} className="text-t1 text-text-primary">{title}</h2>
        {description && <p id={did} className="text-b3 whitespace-pre-line text-text-secondary">{description}</p>}
      </div>
      <div className="flex h-[60px] border-t border-border-default">
        {two && (
          <>
            <button type="button" onClick={onCancel} className="flex-1 text-[16px] leading-[22px] font-semibold text-text-primary hover:bg-bg-gray">{cancelLabel}</button>
            <span className="my-0 w-px bg-border-default" />
          </>
        )}
        <button type="button" onClick={onConfirm} className={cn('flex-1 text-[16px] leading-[22px] font-semibold hover:bg-bg-gray', strong ? 'text-purple-700' : 'text-text-primary')}>
          {confirmLabel}
        </button>
      </div>
      {onClose && (
        <button type="button" aria-label="닫기" onClick={onClose} className="absolute top-1.5 right-1.5 text-text-secondary">
          <Icon name="close" />
        </button>
      )}
    </div>
  );
  if (!modal) return card;
  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">{card}</div>;
}
