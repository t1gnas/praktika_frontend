const variants = {
    primary: `bg-accent-primary text-text-on-accent hover:bg-accent-primary-hover active:bg-accent-primary-pressed disabled:bg-surface disabled:text-text-disabled disabled:cursor-not-allowed`,
    secondary: `bg-surface text-text-primary border border-line-strong hover:bg-hover hover:border-accent-primary active:bg-tile active:border-line-strong disabled:bg-surface disabled:border-line-subtle disabled:text-text-disabled disabled:cursor-not-allowed`,
    ghost: `bg-transparent text-text-primary hover:bg-hover active:bg-surface disabled:bg-transparent disabled:text-text-disabled disabled:cursor-not-allowed`,
}

const sizes = {
    l: 'text-button-l h-button-height-l w-button-width-l px-space-32 gap-space-12 rounded-lg',
    m: 'text-button-m h-button-height-m w-button-width-m px-space-24 gap-space-8 rounded-lg',
    wide: 'text-button-l h-button-height-l w-full px-space-32 gap-space-12 rounded-lg',
}

export function Base_Button({ variant = 'primary', size = 'l', type = 'button', disabled, onClick, children, icon, className = ''}){
    return (<button
        type={type}
        disabled={disabled}
        onClick={onClick}
        className={`inline-flex items-center justify-center ${variants[variant]} ${sizes[size]} ${className}`}>{icon} {children}</button>);
}