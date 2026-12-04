import { SIZE } from '../constants/gameVariables'

export function createBoard(size, fill = null){
    return Array.from({length:size}, () => Array.from({length:size}, () => fill));
}

export function randomCell() {
    return {
        r: Math.floor(Math.random()*SIZE),
        c: Math.floor(Math.random()*SIZE),
    }
}
