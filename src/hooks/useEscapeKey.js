import { useEffect } from "react"

export function useEscapeKey(onEscape, deps){
    useEffect(() => {
        function onKeyDown(e) {
            if (e.key === 'Escape') onEscape()
        }
        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
    }, deps)
}
