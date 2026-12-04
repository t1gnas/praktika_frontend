import { useState, useEffect } from "react";
import { StatItem } from "../molecules/StatItem";
import { BaseButton } from "../atoms/BaseButton";
import { BaseBadge } from "../atoms/BaseBadge";
import { BaseModal } from "../atoms/BaseModal";

const kbd = 'inline-flex items-center justify-center min-w-space-32 h-space-32 px-space-8 rounded-md border border-line-strong bg-surface font-mono text-mono-xs text-text-primary'
const card = 'flex-1 h-[118px] p-space-20 bg-surface rounded-2xl border border-line-subtle'

export function GameOver({gameOver, setGameOver, average, best, worst, misses, hits, total, leaderboard, handleStart, saveResult}){
    const [name, setName] = useState('')

    useEffect(() => {
        if (!gameOver) return
        function onKeyDown(e) {
            if (e.target.tagName === 'INPUT') return
            if (e.key === 'r' || e.key === 'R') handleStart()
        }
        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
    }, [gameOver, handleStart])

    const today = new Date().toISOString().slice(0, 10)
    const rank = leaderboard.filter((e) => e.date === today && e.average < average).length + 1

    function handleSubmit(e){
        e.preventDefault()
        saveResult(name)
    }

    return(
        <BaseModal open={gameOver} onClose={() => setGameOver(false)}>
            <div className='flex justify-between items-center'>
                <BaseBadge variant='Success'>
                    <span className='font-mono text-mono-xs uppercase tracking-widest'>Žaidimas baigtas · {hits} / {total}</span>
                </BaseBadge>
                <button type='button' onClick={() => setGameOver(false)} className='size-space-40 flex items-center justify-center rounded-lg bg-surface border border-line-subtle text-text-primary hover:bg-hover'>
                    <svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round'><path d='M6 6l12 12M18 6L6 18' /></svg>
                </button>
            </div>

            <div className='flex flex-col items-center gap-space-8'>
                <span className='text-eyebrow uppercase text-text-muted'>Tavo vidutinis reakcijos laikas</span>
                <div className='flex items-baseline gap-space-8'>
                    <span className='text-display-score font-mono text-accent-primary text-shadow-glow-lime'>{Math.round(average)}</span>
                    <span className='text-mono-l font-mono text-text-muted'>ms</span>
                </div>
            </div>

            <div className='flex gap-space-16'>
                <div className={card}>
                    <StatItem label='Geriausias' value={Math.round(best)} classLabel1='text-eyebrow uppercase text-text-muted' classLabel2='text-h2 text-accent-primary' classLabel3='text-mono-s font-mono text-text-muted' />
                </div>
                <div className={card}>
                    <StatItem label='Lėčiausias' value={Math.round(worst)} classLabel1='text-eyebrow uppercase text-text-muted' classLabel2='text-h2 text-text-primary' classLabel3='text-mono-s font-mono text-text-muted' />
                </div>
                <div className={card}>
                    <StatItem label='Klaidos' value={misses} unit='vnt.' classLabel1='text-eyebrow uppercase text-text-muted' classLabel2='text-h2 text-text-primary' classLabel3='text-mono-s font-mono text-text-muted' />
                </div>
            </div>

            <div className='flex items-center justify-center gap-space-12'>
                <span className={kbd}>{rank}</span>
                <span className='text-body-m text-text-secondary'>Tai būtų {rank} vieta šiandienos lentelėje</span>
            </div>

            <hr className='border-line-subtle' />

            <form onSubmit={handleSubmit} className='flex flex-col gap-space-24'>
                <label className='flex flex-col gap-space-12'>
                    <span className='text-input text-text-secondary'>Įrašyk vardą į lyderių lentelę</span>
                    <div className='h-[72px] px-space-24 flex items-center gap-space-16 rounded-xl border border-line-strong bg-canvas focus-within:border-line-focus focus-within:shadow-focus-ring'>
                        <svg width='22' height='22' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' className='text-accent-primary'><circle cx='12' cy='8' r='4' /><path d='M4 21c0-4 4-6 8-6s8 2 8 6' /></svg>
                        <input value={name} onChange={(e) => setName(e.target.value)} className='flex-1 bg-transparent outline-none text-body-l text-text-primary caret-accent-primary' />
                    </div>
                </label>

                <div className='flex gap-space-16'>
                    <BaseButton variant='secondary' size='wide' onClick={() => handleStart()} icon={
                        <svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'><path d='M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4' /></svg>
                    }>Žaisti dar kartą</BaseButton>
                    <BaseButton variant='primary' size='wide' type='submit' className='shadow-glow-lime' icon={
                        <svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round'><path d='M5 12l5 5L20 7' /></svg>
                    }>Išsaugoti rezultatą</BaseButton>
                </div>
            </form>

            <div className='flex items-center justify-center gap-space-12'>
                <kbd className={kbd}>ENTER</kbd>
                <span className='text-body-m text-text-muted'>išsaugoti</span>
                <kbd className={kbd}>R</kbd>
                <span className='text-body-m text-text-muted'>žaisti dar kartą</span>
            </div>
        </BaseModal>
    )
}
