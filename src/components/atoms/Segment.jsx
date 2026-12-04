const variant = {
    empty: `w-[40px] h-[8px] rounded-full bg-hover`,
    done: `w-[40px] h-[8px] rounded-full bg-accent-secondary shadow-glow-cyan`,
    current: `w-[40px] h-[8px] rounded-full bg-accent-primary shadow-glow-cyan`,
}

export function Segment({ state = 'empty' }){
    return <span className={`block ${variant[state]}`}></span>
}
