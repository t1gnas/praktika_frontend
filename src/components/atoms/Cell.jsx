export function Cell({value, onClick, active}){
    return (
        <button className={active ? 'Cell active' : 'Cell'} onClick={onClick} disabled={!active}>{value}</button>
    )
}