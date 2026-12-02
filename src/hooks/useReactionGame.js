import { useState, useEffect } from "react"
import { createBoard } from "../utils/board"
import {SIZE, TARGET} from '../constants/game_variables'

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

    function handleStart(){
        if (!playing) {
            setStart(performance.now())
            setTime(0)
            setActive(randomCell())
            setHits(0)
            setBest(Number.MAX_SAFE_INTEGER)
            setAverage(0)
            setLastHit(performance.now())
        } else{
            setActive(null)
        }
        setPlaying(!playing)
    }

    useEffect(() => {
        if (!playing) return;

        const id = setInterval(() =>{
            setTime(performance.now() - start);
        }, 10);
        
        return () => clearInterval(id);
    }, [playing])

    function randomCell() {
        return {
            r: Math.floor(Math.random()*SIZE),
            c: Math.floor(Math.random()*SIZE),
        }
    }

    function handleCellClick({isActive}){
        if (isActive){
            setHits(hits+1)
            let currentHit = performance.now() - lastHit
            let newList = [...hitList, currentHit]
            if (best > currentHit) setBest(currentHit)
            setHitList(newList)
            setLastHit(performance.now())
            setAverage(newList.reduce((a,b) => a + b, 0)/newList.length)
            if(hits + 1>=TARGET){
                handleStart()
            } else{
                setActive(randomCell())
            }
        } else {
            
        }
    }

    return { playing, board, active, time, hits, best, average, handleStart, handleCellClick }
}