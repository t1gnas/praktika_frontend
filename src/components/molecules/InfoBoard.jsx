import { Heading } from "../atoms/Heading"
import { Paragraph } from "../atoms/Pragraph"

export function InfoBoard({level, title, text}){
    return(
        <>
            <Heading level={level}>{title}</Heading>
            <Paragraph>{text}</Paragraph>
        </>
    )
}