import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { Icon } from '../Icon/Icon';
import { Button } from '../Button/Button';

export interface BottomSheetProps {
  title: ReactNode;
  children?: ReactNode;
  /** 하단 Primary 버튼 레이블 */
  actionLabel?: string;
  onAction?: () => void;
  onClose?: () => void;
  /** 화면 아래에 띄우기. false면 그 자리에 그립니다(문서용) */
  modal?: boolean;
  open?: boolean;
  className?: string;
}

/** 바텀시트(폭 360, 위 모서리 20). Figma `bottomsheet`(1:40752) */
export function BottomSheet({ title, children, actionLabel, onAction, onClose, modal = true, open = true, className }: BottomSheetProps) {
  if (!open) return null;
  const sheet = (
    <section role={modal ? 'dialog' : undefined} aria-modal={modal || undefined} aria-label={typeof title === 'string' ? title : undefined}
      className={cn('flex w-[360px] max-w-full flex-col rounded-t-[20px] bg-white font-sans', className)}>
      <header className="flex h-[60px] items-start justify-between px-5 pt-5">
        <h2 className="text-mo-h3 text-gray-650">{title}</h2>
        {onClose && (
          <button type="button" aria-label="닫기" onClick={onClose} className="text-text-secondary">
            <Icon name="close" size={20} />
          </button>
        )}
      </header>
      <div className="min-h-[171px] px-5">{children}</div>
      {actionLabel && (
        <footer className="px-5 pt-2 pb-3">
          <Button fullWidth onClick={onAction}>{actionLabel}</Button>
        </footer>
      )}
    </section>
  );
  if (!modal) return sheet;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50" onClick={(e) => e.target === e.currentTarget && onClose?.()}>
      {sheet}
    </div>
  );
}
