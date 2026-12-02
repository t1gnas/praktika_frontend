import { Cell } from '../atoms/Cell'

export function GridMap({active, board, size, handleCellClick}){
    return(
        <div style = {{ display: "grid", gridTemplateColumns: `repeat(${size}, 50px)`}}>
            {board.map((row, r) => row.map((cell, c) => 
            {const isActive = active && active.r === r && active.c === c 
                return (
                    <Cell key={`${r}-${c}`} value={cell} active={isActive} onClick={isActive ? handleCellClick : undefined} />
            )}))}
        </div>
    )
}