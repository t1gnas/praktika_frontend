import { LeaderboardRow } from "../../molecules/LeaderboardRow"

export function Leaderboard({ entries, currentId }){
    return(
        <div className='w-[380px] p-space-20 flex flex-col gap-space-8 bg-surface rounded-2xl border border-line-subtle'>
            <span className='text-eyebrow uppercase text-text-muted'>Lyderiai Geriausias Data Vidurkis</span>
            {entries.map((entry) => (
                <LeaderboardRow
                    key={entry.id}
                    name={entry.name}
                    best={entry.best}
                    date={entry.date}
                    average={entry.average}
                    state={entry.id === currentId ? 'current' : 'default'}
                />
            ))}
        </div>
    )
}
