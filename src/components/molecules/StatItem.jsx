import { Paragraph } from "../atoms/Pragraph";

export function StatItem({label, value}){
    return <Paragraph>{label}: {value}</Paragraph>
}