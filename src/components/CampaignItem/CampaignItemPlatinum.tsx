import { cn } from '../../lib/cn';
import { CountryFlags } from './CountryFlags';
import { SelectionBadge } from './SelectionBadge';
import { Description, PointPill, PriceRow, Recruit, Tags, Thumb, type CampaignItemBaseProps } from './shared';

export type CampaignItemPlatinumProps = CampaignItemBaseProps;

/**
 * 커넥트관(플래티넘) 가로 카드. PC 435 · Mobile 328.
 * PC는 남은 기간(`highlight`)이 아래 줄 오른쪽에 따로 나오고, 실구매가(`price`)는 PC만 있습니다.
 * Figma `CampaignItem/Platinum`(21034:4055)
 */
export function CampaignItemPlatinum({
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
}: CampaignItemPlatinumProps) {
  // 여백은 테두리 2px을 포함해 PC 16px, 모바일 12px입니다
  const box = 'flex flex-col rounded-8 border-2 border-gray-250 bg-bg-white font-sans text-text-primary no-underline';

  if (platform === 'pc') {
    return (
      <a href={href} className={cn(box, 'w-[435px] gap-4 p-3.5', className)}>
        <span className="flex items-center justify-between gap-4">
          <span className="flex h-[152px] min-w-0 flex-1 flex-col justify-between">
            <span className="flex flex-col gap-2">
              <span className="flex flex-col gap-1">
                <span className="block truncate text-[18px] leading-[25px] font-bold">{title}</span>
                {description && <span className="block truncate text-b2">{description}</span>}
              </span>
              {price && <PriceRow price={price} size="pc" />}
              {point !== undefined && <PointPill point={point} size="l" className="self-start" />}
            </span>
            {applicants !== undefined && <Recruit label={recruitLabel} applicants={applicants} capacity={capacity} className="text-b2" />}
          </span>
          <Thumb image={image} size={152} radius="rounded-8">
            {countries?.length ? <CountryFlags countries={countries} size="l" className="absolute top-1.5 left-1.5" /> : null}
            {selection && <SelectionBadge type={selection} size="l" className="absolute right-1.5 bottom-1.5" />}
          </Thumb>
        </span>
        <span className="flex items-center justify-between gap-2">
          <Tags channels={channels} type={type} size="pc" />
          {highlight && <span className="shrink-0 text-b3 font-bold text-brand">{highlight}</span>}
        </span>
      </a>
    );
  }

  return (
    <a href={href} className={cn(box, 'w-[328px] p-2.5', className)}>
      <span className="flex gap-2">
        <span className="flex min-w-0 flex-1 flex-col justify-between gap-2">
          <span className="flex flex-col gap-1">
            <Tags channels={channels} type={type} size="mo" />
            <span className="flex flex-col gap-1">
              <span className="block truncate text-b3">{title}</span>
              <Description highlight={highlight} description={description} className="text-c1" />
            </span>
          </span>
          <span className="flex items-center justify-between gap-2">
            {point !== undefined ? <PointPill point={point} size="s" /> : <span />}
            {applicants !== undefined && (
              <Recruit label={recruitLabel} applicants={applicants} capacity={capacity} className="text-[12px] leading-[18px]" />
            )}
          </span>
        </span>
        <Thumb image={image} size={88} radius="rounded-4">
          {countries?.length ? <CountryFlags countries={countries} size="xs" className="absolute top-1 left-1" /> : null}
          {selection && <SelectionBadge type={selection} size="m" className="absolute right-1 bottom-1" />}
        </Thumb>
      </span>
    </a>
  );
}
