import { variants } from './constants'

export function GameCell({state = 'idle', onClick, active}){
    return (
        <button className={`size-13 rounded-md transition-colors duration-150 ${variants[state]}`} onClick={onClick}></button>
    )
}
