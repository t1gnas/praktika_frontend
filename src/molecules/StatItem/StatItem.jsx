import { StatEyebrow } from "../../atoms/StatEyebrow";
import { StatData } from "../../atoms/StatData";
import { StatUnit } from "../../atoms/StatUnit";

export function StatItem({ label, value, unit = 'ms', variant = 'm', valueClassName = '' }) {
    return (
        <div className="flex flex-col gap-space-8">
            <StatEyebrow value={label} variant={variant} />
            <div className="flex items-baseline gap-space-4">
                <StatData value={value} variant={variant} className={valueClassName} />
                <StatUnit value={unit} variant={variant} />
            </div>
        </div>
    )
}
