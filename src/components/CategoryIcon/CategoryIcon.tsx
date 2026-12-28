import { Graphic } from '../../lib/Graphic';

export const CATEGORIES = {
  'Beauty&Fashion': { file: 'Beauty-Fashion', label: '뷰티·패션' },
  Beauty: { file: 'Beauty', label: '뷰티' },
  Fashion: { file: 'Fashion', label: '패션' },
  Food: { file: 'Food', label: '맛집' },
  Cafe: { file: 'Cafe', label: '카페' },
  Lodging: { file: 'Lodging', label: '숙박' },
  Leisure: { file: 'Leisure', label: '여가' },
  Life: { file: 'Life', label: '생활' },
  Grocery: { file: 'Grocery', label: '식품' },
  Shipment: { file: 'Shipment', label: '배송' },
  Writer: { file: 'Writer', label: '기자단' },
  Etc: { file: 'Etc', label: '기타' },
} as const;
export type Category = keyof typeof CATEGORIES;

export interface CategoryIconProps {
  /** 카테고리 종류 */
  category: Category;
  /** 선택(컬러) · 비선택(회색) */
  active?: boolean;
  /** 크기(px), 기본 20 */
  size?: number;
  /** 추가 스타일 */
  className?: string;
}

/** 카테고리 아이콘(20). Figma `Category`(5884:65697) */
export function CategoryIcon({ category, active = true, size = 20, className }: CategoryIconProps) {
  const c = CATEGORIES[category];
  return <Graphic name={`category/${c.file}${active ? '' : '-off'}`} width={size} label={c.label} className={className} />;
}
