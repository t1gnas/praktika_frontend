import { variant } from './constants'

export function ProgressSegment({ state = 'empty' }){
    return <span className={`block ${variant[state]}`}></span>
}
