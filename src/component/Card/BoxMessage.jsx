import style from "./BoxMessage.module.css";

export default function BoxMessage({message, error}) {
    return (
        <div className={error === "true" ? style.__box_success: style.__box_error}>
            <p>{message}</p>
        </div>
    );
}