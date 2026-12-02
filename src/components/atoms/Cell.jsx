const variants = {
    idle: 'bg-tile hover:bg-tile-hover',
    target: 'bg-game-target',
    hit: 'bg-game-hit',
    miss: 'bg-game-miss',
}

export function Cell({state = 'idle', value, onClick, active}){
    return (
        <button className={`size-13 rounded-md transition-colors duration-300 ${variants[state]}`} onClick={onClick} disabled={!active}>{value}</button>
    )
}