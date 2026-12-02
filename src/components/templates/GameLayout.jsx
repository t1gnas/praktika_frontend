export function GameLayout({left, center, right}){
    return(
        <div className='flex'>
            <div>{left}</div>
            <div>{center}</div>
            <div>{right}</div>
        </div>
    )
}