const variants = {
    idle: 'bg-tile hover:bg-tile-hover border border-line-subtle',
    target: 'z-10 bg-game-target shadow-glow-target border border-line-subtle',
    hit: 'z-10 bg-game-hit shadow-glow-hit border border-line-subtle',
    miss: 'z-10 bg-game-miss shadow-glow-miss border border-line-subtle',
}

export function Cell({state = 'idle', onClick, active}){
    return (
        <button className={`size-13 rounded-md transition-colors duration-150 ${variants[state]}`} onClick={onClick}></button>
    )
}