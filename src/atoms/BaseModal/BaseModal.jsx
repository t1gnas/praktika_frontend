export function BaseModal({open, onClose, children}){
    if (!open) return null

    return (
        <div onClick={onClose} className='fixed inset-0 z-50 flex items-center justify-center bg-overlay backdrop-blur-backdrop'>
            <div onClick={(e) => e.stopPropagation()} className='w-[720px] p-space-48 flex flex-col gap-space-24 bg-surface-raised rounded-3xl border border-line-subtle shadow-elevation-modal'>
                {children}
            </div>
        </div>
    )
}
