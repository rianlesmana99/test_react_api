import style from "./Button.module.css"

export default function Button({type="submit", content}) {
    return (
        <button type={type} className={style.__button}>{content}</button>
    );
}