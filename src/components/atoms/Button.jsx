const variants = {
    primary: 'bg-accent-primary text-text-on-accent hover:bg-accent-primary-hover active:bg-accent-primary-pressed disabled:bg-hover disabled:text-text-disabled',
    secondary: ''
}

const sizes = {
    l: 'text-button-l px-space-24 py-space-16 rounded-lg',
    m: 'text-button-m px-space-20 py-space-12 rounded-md',
    s: 'text-input px-space-16 py-space-8 rounded-md'
}

export function Button({ variant = 'primary', size = 'l', disabled, onClick, children}){
    return (<button
        disabled={disabled}
        onClick={onClick}
        className={`inline-flex items-center ${variants[variant]} ${sizes[size]}`}>{children}</button>);
}