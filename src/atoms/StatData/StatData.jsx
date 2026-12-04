import { size } from "./constants"

export function StatData({ value, variant, className = '' }){
    return(<span className={`${size[variant]} ${className}`}>{value}</span>)
}
