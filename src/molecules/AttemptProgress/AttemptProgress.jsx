import { ProgressSegment } from "../../atoms/ProgressSegment"

export function AttemptProgress({ hits, total, playing }){
    const attempt = playing ? Math.min(hits + 1, total) : hits

    return(
        <div className='flex flex-col gap-space-8'>
            <div className='flex justify-between'>
                <span className='text-eyebrow uppercase text-text-muted'>Paspaudimas</span>
                <span className='text-eyebrow uppercase text-text-primary'>{attempt}/{total}</span>
            </div>
            <div className='flex gap-space-6'>
                {Array.from({ length: total }, (_, i) => {
                    const state = i < hits ? 'done' : (playing && i === hits) ? 'current' : 'empty'
                    return <ProgressSegment key={i} state={state} />
                })}
            </div>
        </div>
    )
}
