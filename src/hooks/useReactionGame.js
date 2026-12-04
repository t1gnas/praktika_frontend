import { useState, useEffect } from "react"
import { createBoard } from "../utils/board"
import {SIZE, TARGET, PENALTY} from '../constants/game_variables'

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
    const [flash, setFlash] = useState(null)
    const [change, setChange]= useState(null)
    const [variant, setVariant] = useState(null)
    const [arrow, setArrow] = useState(null)
    const [direction, setDirection] = useState(null)
    const [currentHit, setCurrentHit] = useState(0)
    const [previousHit, setPreviousHit] = useState(0)
    const [paused, setPaused] = useState(false)
    const [pausedAt, setPausedAt] = useState(0)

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
            setChange(null)
            setVariant(null)
            setArrow(null)
            setDirection(null)
            setPaused(false)
            setPausedAt(0)
        } else{
            setActive(null)
        }
        setPlaying(!playing)
    }

    useEffect(() => {
        function onKeyDown(e) {
            if (e.key === 'Escape') handlePause()
        }
        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
    }, [playing, paused, pausedAt, start, lastHit])

    useEffect(() => {
        if (!playing || paused) return;

        const id = setInterval(() =>{
            setTime(performance.now() - start);
        }, 10);
        
        return () => clearInterval(id);
    }, [playing, paused, start])

    function randomCell() {
        return {
            r: Math.floor(Math.random()*SIZE),
            c: Math.floor(Math.random()*SIZE),
        }
    }

    function showFlash({row, column, type}){
        setFlash({row, column, type})
        setTimeout(() => setFlash(null), 150)
    }

    function handlePause() {
        if (!playing) return
        if (!paused) {
            setPausedAt(performance.now())
        } else {
            const pauseLength = performance.now() - pausedAt
            setStart(start + pauseLength)
            setLastHit(lastHit + pauseLength)
        }
        setPaused(!paused)
    }

    function handleCellClick(r,c){
        if (paused) return
        if (!active) return
        if (active.r == r && active.c == c){
            showFlash({row: r, column: c, type: 'hit'})
            setHits(hits+1)
            let current = performance.now() - lastHit
            let previous = hitList[hitList.length-1]
            setCurrentHit(current)
            setPreviousHit(previous)
            if (current > previous){
                setChange(current-previous)
                setVariant('Warning')
                setArrow('▲')
                setDirection('leciau')
            } else {
                setChange(previous-current)
                setVariant('Success')
                setArrow('▼')
                setDirection('greiciau')
            }
            let newList = [...hitList, current]
            if (best > current) setBest(current)
            setHitList(newList)
            setLastHit(performance.now())
            let now = performance.now()
            setAverage((now-start)/newList.length)
            if(hits + 1>=TARGET){
                setTime(now-start)
                handleStart()
            } else{
                setActive(randomCell())
            }
        } else {
            showFlash({row: r, column: c, type: 'miss'})
            setStart(start - PENALTY)
            setActive(randomCell())
        }
    }

    return { playing, board, active, flash, time, hits, best, average, handleStart, handleCellClick, change, variant, arrow, direction, currentHit, previousHit, hitList}
}