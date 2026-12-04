import { useState } from "react"

export function useHitComparison(){
    const [change, setChange]= useState(null)
    const [variant, setVariant] = useState(null)
    const [arrow, setArrow] = useState(null)
    const [direction, setDirection] = useState(null)

    function compareHits(current, previous){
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
    }

    function resetComparison(){
        setChange(null)
        setVariant(null)
        setArrow(null)
        setDirection(null)
    }

    return { change, variant, arrow, direction, compareHits, resetComparison }
}
