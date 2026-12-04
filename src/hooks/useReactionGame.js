import { useState } from "react"
import { createBoard, randomCell } from "../utils/board"
import {SIZE, TARGET, PENALTY} from '../constants/gameVariables'
import { useFlash } from "./useFlash"
import { useHitComparison } from "./useHitComparison"
import { usePause } from "./usePause"
import { useEscapeKey } from "./useEscapeKey"
import { useGameTimer } from "./useGameTimer"
import { useLeaderboard } from "./useLeaderboard"

export function useReactionGame(){
    const [playing, setPlaying] = useState(false)
    const [board, setBoard] = useState(() => createBoard(SIZE))
    const [time, setTime] = useState(0)
    const [start, setStart]= useState(0)
    const [hitTime, setHitTime] = useState(Number.MAX_SAFE_INTEGER)
    const [hitList, setHitList] = useState([])
    const [lastHit, setLastHit] = useState(0)
    const [active, setActive] = useState(null)
    const [hits, setHits] = useState(0)
    const [average, setAverage] = useState(0)
    const [best, setBest] = useState(Number.MAX_SAFE_INTEGER)
    const [misses, setMisses] = useState(0)
    const [currentHit, setCurrentHit] = useState(0)
    const [previousHit, setPreviousHit] = useState(0)
    const [leaderBoard, setLeaderBoard] = useState([])
    const [open, setOpen] = useState(false)
    const [gameOver, setGameOver] = useState(false)
    const [worstHit, setWorstHit] = useState(0)

    const { flash, showFlash } = useFlash()
    const { change, variant, arrow, direction, compareHits, resetComparison } = useHitComparison()
    const { paused, setPaused, pausedAt, setPausedAt, handlePause } = usePause({ playing, start, setStart, lastHit, setLastHit })
    const { leaderboard, currentId, addEntry } = useLeaderboard()

    useEscapeKey(handlePause, [playing, paused, pausedAt, start, lastHit])
    useGameTimer({ playing, paused, start, setTime })

    function handleStart(){
        if (!playing) {
            setStart(performance.now())
            setTime(0)
            setActive(randomCell())
            setHits(0)
            setBest(Number.MAX_SAFE_INTEGER)
            setAverage(0)
            setLastHit(performance.now())
            setHitList([])
            resetComparison()
            setPaused(false)
            setPausedAt(0)
            setGameOver(false)
            setWorstHit(0)
            setCurrentHit(0)
            setMisses(0)
        } else{
            setActive(null)
        }
        setPlaying(!playing)
    }

    function handleHit(r, c){
        showFlash({row: r, column: c, type: 'hit'})
        setHits(hits+1)
        let current = performance.now() - lastHit
        let previous = hitList[hitList.length-1]
        setCurrentHit(current)
        setPreviousHit(previous)
        if (previous !== undefined) compareHits(current, previous)
        let newList = [...hitList, current]
        if (best > current) setBest(current)
        if (worstHit < current) setWorstHit(current)
        setHitList(newList)
        setLastHit(performance.now())
        let now = performance.now()
        setAverage((now-start)/newList.length)
        if(hits + 1>=TARGET){
            setTime(now-start)
            setGameOver(true)
            handleStart()
        } else{
            setActive(randomCell())
        }
    }

    function handleMiss(r, c){
        setMisses(misses+1)
        showFlash({row: r, column: c, type: 'miss'})
        setStart(start - PENALTY)
        setActive(randomCell())
    }

    function handleCellClick(r,c){
        if (paused) return
        if (!active) return
        if (active.r == r && active.c == c){
            handleHit(r, c)
        } else {
            handleMiss(r, c)
        }
    }

    function saveResult(name){
        const entry = {
            id: Date.now(),
            name: name.trim() || 'Žaidėjas',
            best,
            average,
            date: new Date().toISOString().slice(0, 10),
        }
        addEntry(entry)
        setGameOver(false)
    }

    return { playing, board, active, flash, time, hits, best, average, worstHit, misses, handleStart, handleCellClick, change, variant, arrow, direction, currentHit, previousHit, hitList, leaderboard, currentId, gameOver, setGameOver, saveResult}
}
