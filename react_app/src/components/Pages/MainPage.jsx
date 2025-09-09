import { useState } from "react";
import Input_UI from "../UI/Input_UI/Input_UI";
import Button_UI from "../UI/Button_UI/Button_UI";
import styles from "./MainPage.module.css";

function MainPage() {
  const [number, setNumber] = useState(""); 
  const [numberSystem, setNumberSystem] = useState(""); 
  const [numberResultSystem, setResultNumberSystem] = useState(""); 
  const [result, setResult] = useState(""); 

  // Проверка на правильность ввода
  // base - введеная система исчисления
  // digit - проверяемая цифра
  const isValidDigit = (digit, base) => {
    if (base <= 10) {
      // проверка с помощью регулярного выражения
      return /^[0-9]+$/.test(digit) && parseInt(digit) < base;
    } else {
      // расширенная проверка для шестнадцатеричной системы
      return /^[0-9A-Fa-f]+$/.test(digit) && parseInt(digit, base) >= 0;
    }
  };

  // Конвертация дробной части
  // fractionStr - строка дробной части числа
  // baseFrom - исходная система исчисления
  // baseTo - система в которую переводим
  const convertFractionalPart = (fractionStr, baseFrom, baseTo) => {
    // сюда записываем дробь переведенную в десятичную систему
    let decimalFraction = 0;
    
    // проходим по каждому символу дробной части и преводим в десятичную
    // digitValue - значение цифры в изначальной системе
    // baseFrom - изначальная система
    for (let i = 0; i < fractionStr.length; i++) {
      const digitValue = parseInt(fractionStr[i], baseFrom);
      decimalFraction += digitValue / Math.pow(baseFrom, i + 1);
    }
    
    // преобразуем десятичную дробь в нужную систему
    let result = "";
    // копия дроби в десятичной системе
    let temp = decimalFraction;
    // точность до 10 знаков после запятой
    let precision = 10; 
    
    // алгоритм перевода дробей 
    while (precision > 0 && temp > 0) {
      // умножаем дробь на новое основание 
      temp *= baseTo;
      // целевая часть это новая цифра  
      const digit = Math.floor(temp);
      // убираем целую часть остовляем дробную
      result += digit.toString(baseTo).toUpperCase();
      // повторяем 
      temp -= digit;
      precision--;
    }
    
    return result;
  };

  // проверка на заполненность полей, иначе выдаем ошибку
  // number - введенное число
  // numberSystem - введенная система исчисления
  // numberResultSystem - система в которую переводим
  const convertNumber = () => {
    if (!number || !numberSystem || !numberResultSystem) {
      alert("Заповніть всі поля!");
      return;
    }

    // преобразуем системы из строк в числа
    const baseFrom = parseInt(numberSystem);
    const baseTo = parseInt(numberResultSystem);

    // проверка на ограние систем исчисления(в задании от 2 до 16)
    if (isNaN(baseFrom) || isNaN(baseTo) || baseFrom < 2 || baseFrom > 16 || baseTo < 2 || baseTo > 16) {
      alert("Некоректна система числення! Допустимі значення від 2 до 16.");
      return;
    }

    // подготовка числа к проверке
    // делаем все буквы в верхнем регистре
    // заменяем запятую на точку
    const normalizedNumber = number.replace(",", ".").toUpperCase().trim();
    
    // разделяем число на целую и дробную часть по разделителю "."
    const parts = normalizedNumber.split(".");
    const integerPart = parts[0];
    const fractionalPart = parts[1] || "";
    
    // проверяем каждую цифру целой части 
    for (let i = 0; i < integerPart.length; i++) {
      if (!isValidDigit(integerPart[i], baseFrom)) {
        alert(`Невірна цифра '${integerPart[i]}' для системи числення ${baseFrom}`);
        return;
      }
    }
    
    // проверяем каждую цифру дробной части
    for (let i = 0; i < fractionalPart.length; i++) {
      if (!isValidDigit(fractionalPart[i], baseFrom)) {
        alert(`Невірна цифра '${fractionalPart[i]}' для системи числення ${baseFrom}`);
        return;
      }
    }

    // функция перевода
    try {
      let resultStr = "";
      
      // если есть дробная часть
      if (fractionalPart) {
        const integerDecimal = parseInt(integerPart, baseFrom);
        // вызываем функцию callback для перевода дробной части
        const fractionalResult = convertFractionalPart(fractionalPart, baseFrom, baseTo);
        
        resultStr = integerDecimal.toString(baseTo).toUpperCase() + 
                   (fractionalResult ? "." + fractionalResult : "");
      } else {
        // для целого числа без дробной части
        // переводим целую часть из baseFrom в десятичную с помощью parseInt
        // затем из десятичной в baseTo с помощью toString
        const decimalNumber = parseInt(integerPart, baseFrom);
        resultStr = decimalNumber.toString(baseTo).toUpperCase();
      }
      // обновляем результат для перерендера компонента
      setResult(resultStr);
      
    } catch (error) {
      alert("Помилка при конвертації: " + error.message);
    }
  };

  return (
    <div className={styles.main}>
      <h1>Лабораторна робота №1: Системи числення</h1>

      <div className={styles.section}>
        <label className={styles.label}>Введіть число та його систему числення</label>
        <div className={styles.inputRow}>
          <Input_UI
            value={numberSystem}
            setValue={setNumberSystem}
            text="Система"
            placeholder="10"
            disabled={false}
            width="100px"
          />
          <Input_UI
            value={number}
            setValue={setNumber}
            text="Число"
            placeholder="2465,223"
            disabled={false}
            width="240px"
          />
        </div>
      </div>

      <div className={styles.section}>
        <label className={styles.label}>Введіть потрібну систему числення</label>
        <div className={styles.inputRow}>
          <Input_UI
            value={numberResultSystem}
            setValue={setResultNumberSystem}
            text="Система"
            placeholder="2"
            disabled={false}
            width="100px"
          />
          <Input_UI
            value={result}
            setValue={setResult}
            text="Результат"
            placeholder="Результат"
            disabled={true}
            width="240px"
          />
        </div>
      </div>

      <div className={styles.sectionButton}>
        <Button_UI text="Конвертувати" onClick={convertNumber} />
      </div>

      <div className={styles.examples}>
        <h3>Приклади з лабораторної:</h3>
        <p>1. 2465.223 (10) → (2), (8), (16)</p>
        <p>2. 8291.48 (10) → (2), (8), (16)</p>
        <p>3. 11010001110010100 (2) → (10), (8), (16)</p>
        <p>4. 1110001111001011 (2) → (10), (8), (16)</p>
        <p>5. 5F3C (16) → (10), (8), (2)</p>
        <p>6. FEDA2 (16) → (10), (8), (2)</p>
      </div>
    </div>
  );
}

export default MainPage;