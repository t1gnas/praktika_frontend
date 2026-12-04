import { variants, sizes } from './constants'

export function BaseButton({ variant = 'primary', size = 'l', type = 'button', disabled, onClick, children, icon, className = ''}){
    return (<button
        type={type}
        disabled={disabled}
        onClick={onClick}
        className={`inline-flex items-center justify-center ${variants[variant]} ${sizes[size]} ${className}`}>{icon} {children}</button>);
}
