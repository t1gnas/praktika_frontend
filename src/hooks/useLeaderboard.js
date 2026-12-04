import { useState } from "react"

export function useLeaderboard(){
    const [leaderboard, setLeaderboard] = useState(() => JSON.parse(sessionStorage.getItem('leaderboard')) ?? [])
    const [currentId, setCurrentId] = useState(null)

    function addEntry(entry){
        const newBoard = [...leaderboard, entry]
            .sort((a, b) => a.average - b.average)
            .slice(0, 10)
        setLeaderboard(newBoard)
        sessionStorage.setItem('leaderboard', JSON.stringify(newBoard))
        setCurrentId(entry.id)
    }

    return { leaderboard, currentId, addEntry }
}
