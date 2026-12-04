import { size } from "./constants"

export function StatUnit({ value, variant }){
    return(<span className={size[variant]}>{value}</span>)
}
