type ButtonProps = {
    text: string,
    classname: string
}

export function Button(props: ButtonProps) {
    return <button className={props.classname}>{props.text}</button>
}