import { InfoBoard } from '../components/molecules/InfoBoard';
import { GridMap } from '../components/organisms/GameBoard';
import { StatBlock } from '../components/organisms/StatBlock';
import { GameLayout } from '../components/templates/GameLayout';
import { useReactionGame } from '../hooks/useReactionGame';
import { SIZE } from '../constants/game_variables'

export default function Game() {
    const game = useReactionGame()
    const bestDisplay = game.best === Number.MAX_SAFE_INTEGER ? 0 : game.best
    return (
        <>
        <GameLayout
            left={<InfoBoard level={1} title='Kaip Zaisti' text='Spausk šviečiantį langelį kuo greičiau. Po 10 paspaudimų apskaičiuosime tavo vidutinį reakcijos laiką.'></InfoBoard>}
            center={<GridMap active={game.active} board={game.board} size={SIZE} handleCellClick={game.handleCellClick}></GridMap>}
            right={<StatBlock time={game.time} hits={game.hits} bestDisplay={bestDisplay} average={game.average} playing={game.playing} handleStart={game.handleStart}></StatBlock>}></GameLayout>
        </>
    );
}
