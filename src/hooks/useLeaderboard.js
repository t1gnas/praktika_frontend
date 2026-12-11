import { useEffect, useState, useCallback } from "react"

const API_URL = "http://localhost:3000"

function toEntry(s){
    return{
        id: s.id,
        name: s.name,
        average: s.average,
        best: s.best,
        worst: s.worst,
        mistakes: s.mistakes,
        date: s.createdAt.slice(0, 10),
    }
}

async function request(path, options){
    const res = await fetch(`${API_URL}${path}`, options)
    const data = await res.json()
    if (!res.ok) throw new Error(data.error ?? `HTTP ${res.status}`)
    return data
}

export function useLeaderboard(){
    const [leaderboard, setLeaderboard] = useState([])
    const [currentId, setCurrentId] = useState(null)
    const [error, setError] = useState(null)

    const fetchLeaderboard = useCallback(async () => {
        try {
            const data = await request('/v1/scores?top=10')
            setLeaderboard(data.scores.map(toEntry))
            setError(null)
        } catch (e){
            setError(e.message)
        }
    }, [])

    useEffect(() => {fetchLeaderboard()}, [fetchLeaderboard])

    async function addEntry({name, average, best, worst, mistakes}){
        const saved = await request('/v1/scores', {
            method: 'POST',
            headers:{'Content-Type': 'application/json', 'X-User-Name': name},
            body: JSON.stringify({average, best, worst, mistakes}),
        })
        setCurrentId(saved.id)
        await fetchLeaderboard()
    }

    return { leaderboard, currentId, addEntry }
}
