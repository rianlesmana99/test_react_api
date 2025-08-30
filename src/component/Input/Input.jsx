import style from "./Input.module.css";

// export default function Input({type="text", content, name, placeholder="Enter data"}) {
//     return (
//         <div>
//             <label>{content}</label>
//             <input type={type} name={name} placeholder={placeholder} />
//         </div>
//     );
// }

export default function Input({type="text", name, placeholder="Enter this", label}) {
    return (
    <div className={style.__input_group}>
        <label className={style.__input_label} htmlFor={name}>{label}</label>
        <input type={type} name={name} placeholder={placeholder} className={style.__input} />
    </div>
    );
}