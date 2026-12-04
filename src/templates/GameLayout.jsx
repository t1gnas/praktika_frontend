export function GameLayout({top, left, center, right}){
    return(
        <div className='flex flex-col items-center gap-space-24 p-space-40 min-h-dvh'>
            {top}
            <div className='flex justify-center items-start gap-space-20'>
                <div>{left}</div>
                <div>{center}</div>
                <div>{right}</div>
            </div>
        </div>
    )
}
