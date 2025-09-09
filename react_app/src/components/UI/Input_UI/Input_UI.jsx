import styles from './Input_UI.module.css'

function Input_UI({ value, setValue, text, placeholder, disabled, width }) {

    const handleChange = (event) => {
        setValue(event.target.value)
    }

  return (
    <div className={styles.Input__Container}>
        <label className={styles.Container__label}>
            {text}
        </label>
        <input 
            className={styles.Container__input}
            style={{
                width: width || "200px",
                backgroundColor: disabled ? "#e5e7eb" : "#ffffff",
                cursor: disabled ? "not-allowed" : "text",
                padding: "6px 8px",
                borderRadius: "4px",
                border: "1px solid #ccc",
            }}
            type='text'
            placeholder={placeholder}
            value={value}
            disabled={disabled}
            onChange={handleChange}
        />
    </div>
  )
}

export default Input_UI
