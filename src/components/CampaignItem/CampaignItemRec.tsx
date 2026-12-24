import { cn } from '../../lib/cn';
import { CountryFlags } from './CountryFlags';
import { SelectionBadge } from './SelectionBadge';
import { Description, PointPill, PriceRow, Recruit, Tags, Thumb, type CampaignItemBaseProps } from './shared';

export type CampaignItemRecProps = CampaignItemBaseProps;

/**
 * 추천 영역 가로 카드. PC 420 · Mobile 328 (썸네일 90 · 88).
 * 실구매가(`price`)는 PC만 있습니다.
 * Figma `CampaignItem/Rec`(21038:5764)
 */
export function CampaignItemRec({
  platform = 'mobile',
  image,
  channels,
  type,
  title,
  highlight,
  description,
  point,
  recruitLabel,
  applicants,
  capacity,
  price,
  selection,
  countries,
  href = '#',
  className,
}: CampaignItemRecProps) {
  const pc = platform === 'pc';
  return (
    <a href={href} className={cn('flex rounded-4 bg-bg-white font-sans text-text-primary no-underline', pc ? 'w-[420px] gap-3' : 'w-[328px] gap-2', className)}>
      <Thumb image={image} size={pc ? 90 : 88} radius="rounded-4">
        {countries?.length ? <CountryFlags countries={countries} size={pc ? 's' : 'xs'} className="absolute top-1 left-1" /> : null}
        {selection && <SelectionBadge type={selection} size="m" className="absolute right-0.5 bottom-0.5" />}
      </Thumb>
      <span className={cn('flex min-w-0 flex-1 flex-col', pc ? 'gap-1.5' : 'justify-between gap-2')}>
        <span className="flex flex-col gap-1">
          <Tags channels={channels} type={type} size="mo" />
          <span className="flex flex-col gap-0.5">
            <span className={cn('block truncate', pc ? 'text-web-t2' : 'text-mo-b2')}>{title}</span>
            <Description highlight={highlight} description={description} className={pc ? 'text-web-b3' : 'text-mo-c1'} />
            {pc && price && <PriceRow price={price} size="pc" />}
          </span>
        </span>
        <span className="flex items-center justify-between gap-2">
          {point !== undefined ? <PointPill point={point} size={pc ? 's' : 'xs'} /> : <span />}
          {applicants !== undefined && (
            <Recruit label={recruitLabel} applicants={applicants} capacity={capacity} className="text-[12px] leading-[18px]" />
          )}
        </span>
      </span>
    </a>
  );
}
