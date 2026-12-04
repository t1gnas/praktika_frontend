import { InfoBoard } from "../../molecules/InfoBoard";
import { BaseButton } from "../../atoms/BaseButton";
import { BaseBadge } from "../../atoms/BaseBadge";

export function InfoGraphic(){
    return(
        <div className = 'w-[380px] h-[290px] p-space-28 flex flex-col items-start gap-space-16 bg-surface rounded-2xl border border-line-subtle'>
            <InfoBoard level={1} title='Kaip Zaisti' text='Spausk šviečiantį langelį kuo greičiau. Po 10 paspaudimų apskaičiuosime tavo vidutinį reakcijos laiką.'></InfoBoard>
            <BaseButton variant='esc' size='xs'></BaseButton>
            <BaseBadge variant='Error'>+100 ms</BaseBadge>
            <kbd className='inline-flex items-center px-space-6 h-space-24 rounded-sm border border-line-strong font-mono text-mono-xs text-text-secondary'>
                Esc
            </kbd>
        </div>
    )
}