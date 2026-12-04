import { variants } from './constants'

export function BaseBadge({variant = 'Neutral', children, classType}){
    return(<span className={`inline-flex items-center gap-space-6 px-space-12 py-space-6 rounded-full border ${variants[variant]}`}>{children}</span>)
}
