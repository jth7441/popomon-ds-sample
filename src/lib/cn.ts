import { clsx, type ClassValue } from 'clsx';

/** className 합치기 도우미 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
