import style from "./modal.module.css";

export default function Modal() {
    return (
        <div className={style.cardEror}>
            <p>Email or password is incorrect</p>
            <p>Please try again.</p>
        </div>
    );
}