export function createBoard(size, fill = null){
    return Array.from({length:size}, () => Array.from({length:size}, () => fill));
}