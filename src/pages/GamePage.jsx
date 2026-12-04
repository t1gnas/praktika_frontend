import { InfoBoard } from '../components/molecules/InfoBoard';
import { GridMap } from '../components/organisms/GameBoard';
import { StatBlock } from '../components/organisms/StatBlock';
import { GameLayout } from '../components/templates/GameLayout';
import { useReactionGame } from '../hooks/useReactionGame';
import { SIZE, TARGET } from '../constants/gameVariables';
import { InfoGraphic } from '../components/organisms/InfoGraphic';
import { AttemptProgress } from '../components/molecules/AttemptProgress';
import { Leaderboard } from '../components/organisms/Leaderboard';
import { BaseButton } from "../components/atoms/BaseButton";
import { GameOver } from '../components/organisms/GameOver';

export default function GamePage() {
    const game = useReactionGame()
    const bestDisplay = game.best === Number.MAX_SAFE_INTEGER ? 0 : game.best
    return (
        <>
        <GameLayout
            top={<AttemptProgress hits={game.hits} total={TARGET} playing={game.playing} />}
            right={
                <div className='flex flex-col gap-space-20'>
                    <InfoGraphic></InfoGraphic>
                    <Leaderboard entries={game.leaderboard} currentId={game.currentId}></Leaderboard>
                    <BaseButton variant='primary' onClick={()=> game.handleStart()}>{game.playing? 'Restartuoti':'Zaisti'}</BaseButton>
                </div>
            }
            center={<GridMap active={game.active} flash={game.flash} board={game.board} size={SIZE} handleCellClick={game.handleCellClick}></GridMap>}
            left={<StatBlock time={game.time} hits={game.hits} bestDisplay={bestDisplay} average={game.average} playing={game.playing} handleStart={game.handleStart} change={game.change} direction={game.direction} variant={game.variant} arrow={game.arrow} currentHit={game.currentHit} previousHit={game.previousHit} hitList={game.hitList}></StatBlock>}>
            </GameLayout>
            <GameOver gameOver={game.gameOver} average={game.average} best={game.best} worst={game.worstHit} misses={game.misses} hits={game.hits} total={TARGET} leaderboard={game.leaderboard} handleStart={game.handleStart} setGameOver={game.setGameOver} saveResult={game.saveResult}></GameOver>
        </>
    );
}
