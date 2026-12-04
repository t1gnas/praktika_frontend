export function BaseHeading({level = 1, children}){
    const Tag = `h${level}`
    return <Tag className="font-bold">{children}</Tag>
}
