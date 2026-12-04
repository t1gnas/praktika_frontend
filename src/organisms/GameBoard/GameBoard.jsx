import { GameCell } from "../../atoms/GameCell"

export function GridMap({active, flash, board, size, handleCellClick}){
    return(
        <div 
        className = 'w-[724px] h-[724px] bg-surface rounded-2xl border border-line-subtle flex flex-col place-content-center gap-space-6'
        style = {{ display: "grid", gridTemplateColumns: `repeat(${size}, 52px)`, gridTemplateRows: `repeat(${size}, 52px)`}}>
            {board.map((row, r) => row.map((cell, c) => 
            {const isActive = active && active.r === r && active.c === c 
                const isFlashing = flash && flash.row === r && flash.column === c
                const state = isFlashing ? flash.type : isActive ? 'target' : 'idle'
                return (
                    <GameCell key={`${r}-${c}`} state={state} onClick={()=> handleCellClick(r,c)} />
            )}))}
        </div>
    )
}