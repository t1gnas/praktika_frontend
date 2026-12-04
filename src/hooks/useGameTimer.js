import { useEffect } from "react"

export function useGameTimer({ playing, paused, start, setTime }){
    useEffect(() => {
        if (!playing || paused) return;

        const id = setInterval(() =>{
            setTime(performance.now() - start);
        }, 10);
        
        return () => clearInterval(id);
    }, [playing, paused, start])
}
