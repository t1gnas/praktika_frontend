import { size } from "./constants"

export function StatEyebrow({ value, variant }){
    return(<span className={size[variant]}>{value}</span>)
}
