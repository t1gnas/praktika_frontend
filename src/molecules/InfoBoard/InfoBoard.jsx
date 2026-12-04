import { BaseHeading } from "../../atoms/BaseHeading"
import { BaseParagraph } from "../../atoms/BaseParagraph"

export function InfoBoard({level, title, text}){
    return(
        <>
            <BaseHeading level={level}>{title}</BaseHeading>
            <BaseParagraph>{text}</BaseParagraph>
        </>
    )
}