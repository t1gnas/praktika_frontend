const states = {
    default: `border-transparent hover:bg-surface`,
    current: `bg-accent-primary-subtle border-accent-primary`,
}

export function LeaderboardRow({ name, best, date, average, state = 'default' }){
    return(
        <div className={`w-full h-[72px] px-space-24 gap-space-24 flex items-center rounded-lg border ${states[state]}`}>
            <span className='flex-1 truncate text-body-s text-text-primary'>{name}</span>
            <span className='text-mono-xs font-mono text-text-secondary'>{Math.round(best)} ms</span>
            <span className='text-mono-xs font-mono text-text-muted'>{date}</span>
            <span className='text-mono-xs font-mono text-text-primary'>{Math.round(average)} ms</span>
        </div>
    )
}
