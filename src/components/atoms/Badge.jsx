const variants = {
    Success: `bg-accent-primary-subtle border-feedback-success text-feedback-success`,
    Info: `bg-accent-secondary-subtle border-accent-secondary text-accent-secondary`,
    Error: `bg-feedback-error-subtle border-feedback-error text-feedback-error`,
    Warning: `bg-feedback-warning-subtle border-feedback-warning text-feedback-warning`,
    Neutral: `bg-hover border-text-secondary text-text-secondary`,
}

export function Badge({variant = 'Neutral', children, classType}){
    return(<span className={`inline-flex items-center gap-space-6 px-space-12 py-space-6 rounded-full border ${variants[variant]}`}>{children}</span>)
}
