import { useState } from "react"

export function useFlash(){
    const [flash, setFlash] = useState(null)

    function showFlash({row, column, type}){
        setFlash({row, column, type})
        setTimeout(() => setFlash(null), 150)
    }

    return { flash, showFlash }
}
