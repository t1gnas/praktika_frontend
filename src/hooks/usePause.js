import { useState } from "react"

export function usePause({ playing, start, setStart, lastHit, setLastHit }){
    const [paused, setPaused] = useState(false)
    const [pausedAt, setPausedAt] = useState(0)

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

    return { paused, setPaused, pausedAt, setPausedAt, handlePause }
}
