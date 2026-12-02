import { Button } from "../atoms/Button"
import { StatItem } from "../molecules/StatItem"

export function StatBlock({time, hits, bestDisplay, average, playing, handleStart}){
    return(
        <>
            <StatItem label='Time' value={time.toFixed(2)}></StatItem>
            <StatItem label='Hits' value={hits}></StatItem>
            <StatItem label='Best hit' value={bestDisplay.toFixed(2)}></StatItem>
            <StatItem label='Average' value={average.toFixed(2)}></StatItem>
            <Button variant='primary' onClick={()=> handleStart()}>{playing? 'Restartuoti':'Zaisti'}</Button>
        </>
    )
}