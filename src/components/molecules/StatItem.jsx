import { BaseParagraph } from "../atoms/BaseParagraph";

export function StatItem({ label, value, unit = 'ms', classLabel1 = '', classLabel2 = '', classLabel3 = '' }) {
    return (
        <div className="flex flex-col gap-space-8">
            <span className={`${classLabel1}`}>{label}</span>
            <div className="flex items-baseline gap-space-4">
                <span className={classLabel2}>{value}</span>
                <span className={classLabel3}>{unit}</span>
            </div>
        </div>
    )
}