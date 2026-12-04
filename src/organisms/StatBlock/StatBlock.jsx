import { BaseButton } from "../../atoms/BaseButton"
import { StatItem } from "../../molecules/StatItem"
import { BaseBadge } from "../../atoms/BaseBadge"
export function StatBlock({time, hits, bestDisplay, average, playing, handleStart, change, direction, variant, arrow, currentHit, hitList}){
    return(
        <div className="flex flex-col gap-space-20">
            <div className = 'w-[380px] h-[232px] p-space-28 flex flex-col items-start gap-space-8 bg-surface rounded-2xl border border-line-subtle'>
                <StatItem variant='l' label='PASKUTINIS' value={Math.floor(currentHit)} />
                {Number.isFinite(change) && (<BaseBadge variant={variant}>{arrow} {Math.round(change)} ms {direction}</BaseBadge>)}
            </div>
            <div className="flex gap-space-20">
                <div className = 'w-[180px] h-[118px] p-space-20 bg-surface rounded-2xl border border-line-subtle'>
                <StatItem variant='m' label='geriausias' value={Math.floor(bestDisplay)} />
                </div>
                <div className = 'w-[180px] h-[118px] p-space-20 bg-surface rounded-2xl border border-line-subtle'>
                <StatItem variant='m' label='vidurkis' value={Math.floor(average)} />
                </div>
            </div>
            <div className='w-[380px] p-space-20 flex flex-col gap-space-8 bg-surface rounded-2xl border border-line-subtle'>
                <span className='text-eyebrow uppercase text-text-muted'>Paspaudimai</span>
                {hitList.map((time, i) => (
                    <div key={i} className='flex justify-between'>
                        <span className='text-mono-s font-mono text-text-muted'>#{String(i + 1).padStart(2, '0')}</span>
                        <span className='text-mono-s font-mono text-text-primary'>{Math.round(time)} ms</span>
                    </div>
                ))}
            </div>
        </div>
    )
}