import { InfoBoard } from '../components/molecules/InfoBoard';
import { GridMap } from '../components/organisms/GameBoard';
import { StatBlock } from '../components/organisms/StatBlock';
import { GameLayout } from '../components/templates/GameLayout';
import { useReactionGame } from '../hooks/useReactionGame';
import { SIZE, TARGET } from '../constants/game_variables';
import { InfoGraphic } from '../components/organisms/InfoGraphic';
import { AttemptProgress } from '../components/molecules/AttemptProgress';

export default function Game() {
    const game = useReactionGame()
    const bestDisplay = game.best === Number.MAX_SAFE_INTEGER ? 0 : game.best
    return (
        <>
        <GameLayout
            top={<AttemptProgress hits={game.hits} total={TARGET} playing={game.playing} />}
            right={<InfoGraphic playing={game.playing} handleStart={game.handleStart}></InfoGraphic>}
            center={<GridMap active={game.active} flash={game.flash} board={game.board} size={SIZE} handleCellClick={game.handleCellClick}></GridMap>}
            left={<StatBlock time={game.time} hits={game.hits} bestDisplay={bestDisplay} average={game.average} playing={game.playing} handleStart={game.handleStart} change={game.change} direction={game.direction} variant={game.variant} arrow={game.arrow} currentHit={game.currentHit} previousHit={game.previousHit} hitList={game.hitList}></StatBlock>}></GameLayout>
        </>
    );
}
