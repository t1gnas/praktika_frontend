import { InfoBoard } from "../molecules/InfoBoard";
import { Base_Button } from "../atoms/Button";
import { Badge } from "../atoms/Badge";

export function InfoGraphic({playing, handleStart}){
    return(
        <>
        <div className = 'w-[380px] h-[290px] p-space-28 flex flex-col items-start gap-space-16 bg-surface rounded-2xl border border-line-subtle'>
            <InfoBoard level={1} title='Kaip Zaisti' text='Spausk šviečiantį langelį kuo greičiau. Po 10 paspaudimų apskaičiuosime tavo vidutinį reakcijos laiką.'></InfoBoard>
            <Base_Button variant='esc' size='xs'></Base_Button>
            <Badge variant='Error'>+100 ms</Badge>
            <kbd className='inline-flex items-center px-space-6 h-space-24 rounded-sm border border-line-strong font-mono text-mono-xs text-text-secondary'>
                Esc
            </kbd>
        </div>
        <div>
            <Base_Button variant='primary' onClick={()=> handleStart()}>{playing? 'Restartuoti':'Zaisti'}</Base_Button>
        </div>
        </>
    )
}