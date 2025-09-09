import styles from './Button_UI.module.css'

function Button_UI({ text, onClick }) {
  return (
    <button className={styles.button} onClick={onClick}>
      {text}
    </button>
  )
}

export default Button_UI
