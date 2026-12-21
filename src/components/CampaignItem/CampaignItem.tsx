import { cn } from '../../lib/cn';
import { CountryFlags } from './CountryFlags';
import { SelectionBadge } from './SelectionBadge';
import { Description, PointPill, PriceRow, Recruit, Tags, Thumb, type CampaignItemBaseProps } from './shared';

export type CampaignItemProps = CampaignItemBaseProps;

/** PC 제목은 앞의 [지역] 부분만 굵게 */
function Title({ title, pc }: { title: string; pc: boolean }) {
  const m = pc ? title.match(/^(\[[^\]]*\])(.*)$/) : null;
  return (
    <span className={cn('block truncate', pc ? 'text-[16px] leading-[22px]' : 'text-mo-b2')}>
      {m ? (
        <>
          <b className="font-bold">{m[1]}</b>
          {m[2]}
        </>
      ) : (
        title
      )}
    </span>
  );
}

/**
 * 메인 리스트 캠페인 카드. PC 280 · Mobile 156.
 * Figma `CampaignItem/Default`(21033:3937)
 */
export function CampaignItem({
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
}: CampaignItemProps) {
  const pc = platform === 'pc';
  return (
    <a href={href} className={cn('flex flex-col font-sans text-text-primary no-underline', pc ? 'w-[280px] gap-3' : 'w-[156px] gap-2', className)}>
      <Thumb image={image} size={pc ? 280 : 156} radius="rounded-m">
        {countries?.length ? (
          <CountryFlags countries={countries} size={pc ? 'l' : 'm'} className={cn('absolute', pc ? 'top-2.5 left-2.5' : 'top-1 left-1')} />
        ) : null}
        {selection && (
          <SelectionBadge type={selection} size={pc ? 'l' : 'm'} className={cn('absolute', pc ? 'right-2.5 bottom-2.5' : 'right-1.5 bottom-1.5')} />
        )}
      </Thumb>
      <span className="flex flex-col gap-2">
        <span className="flex flex-col gap-2">
          <Tags channels={channels} type={type} size={pc ? 'pc' : 'mo'} gap="gap-[5px]" />
          <span className="flex flex-col gap-2">
            <Title title={title} pc={pc} />
            <Description
              highlight={highlight}
              description={description}
              className={pc ? 'text-web-b2' : 'text-mo-c1'}
              highlightClass={pc ? 'text-purple-600' : 'text-primary'}
            />
            {price && <PriceRow price={price} size={pc ? 'pc' : 'mo'} />}
          </span>
        </span>
        {(point !== undefined || applicants !== undefined) && (
          <span className="flex items-center justify-between gap-2">
            {point !== undefined ? <PointPill point={point} size={pc ? 'l' : 'm'} /> : <span />}
            {applicants !== undefined && (
              <Recruit
                label={recruitLabel}
                applicants={applicants}
                capacity={capacity}
                className={cn('text-text-secondary', pc ? 'text-web-b2' : 'text-mo-c1')}
              />
            )}
          </span>
        )}
      </span>
    </a>
  );
}
