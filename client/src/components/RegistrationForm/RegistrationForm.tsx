import { FormEvent, useState } from "react";
import styles from "./RegistrationForm.module.css"

export type RegistrationFormData = {
  login: string;
  password: string;
  name: string;
  email: string;
  phone: string;
}

type FormProps = {
  onSubmit: (data: RegistrationFormData) => void;
}

export default function RegistrationForm({onSubmit}: FormProps) {
  const [formData, setFormData] = useState({
    login: "",
    password: "",
    name: "",
    email: "",
    phone: ""
  });
  
  const [errors, setErrors] = useState({
    login: "",
    password: "",
    name: "",
    email: "",
    phone: ""
  });

  const isValid = (): boolean => {
    let result = true;
    const newErrors = {
      login: "",
      password: "",
      name: "",
      email: "",
      phone: ""
    };

    // Валидация логина
    if (!/^([a-z0-9]{6,20})$/.test(formData.login)) {
      newErrors.login = "Логин должен содержать от 6 до 20 символов латинского алфавита и цифры.";
      result = false;
    }

    if (formData.login.length === 0) {
      newErrors.login = "Логин не может быть пустым.";
      result = false;
    }

    // Валидация пароля
    if (formData.password.length === 0) {
      newErrors.password = "Пароль не может быть пустым.";
      result = false;
    }

    if (formData.password.length < 6) {
      newErrors.password = "Пароль должен содержать минимум 6 символов.";
      result = false;
    }

    // Валидация имени
    if (formData.name.length === 0) {
      newErrors.name = "Имя не может быть пустым.";
      result = false;
    }

    // Валидация email
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Введите корректный email адрес.";
      result = false;
    }

    // Валидация телефона
    if (!/^\+?[78][-\(]?\d{3}\)?-?\d{3}-?\d{2}-?\d{2}$/.test(formData.phone)) {
      newErrors.phone = "Введите корректный номер телефона.";
      result = false;
    }

    setErrors(newErrors);
    return result;
  };

  const handleChange = (field: keyof typeof formData) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value
    }));
    // Очищаем ошибку при вводе
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ""
      }));
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isValid()) {
      onSubmit(formData);
    }
  };

  return (
    <div className={styles.registrationForm}>
      <h3>Регистрация</h3>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label className={styles.label}>
            Имя:
            <input 
              type="text" 
              value={formData.name} 
              onChange={handleChange('name')}
              className={styles.input}
              placeholder="Введите ваше имя"
            />
          </label>
          {errors.name && <div className={styles.error}>{errors.name}</div>}
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>
            Email:
            <input 
              type="email" 
              value={formData.email} 
              onChange={handleChange('email')}
              className={styles.input}
              placeholder="example@mail.ru"
            />
          </label>
          {errors.email && <div className={styles.error}>{errors.email}</div>}
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>
            Телефон:
            <input 
              type="tel" 
              value={formData.phone} 
              onChange={handleChange('phone')}
              className={styles.input}
              placeholder="+7 (999) 123-45-67"
            />
          </label>
          {errors.phone && <div className={styles.error}>{errors.phone}</div>}
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>
            Логин:
            <input 
              type="text" 
              value={formData.login} 
              onChange={handleChange('login')}
              className={styles.input}
              placeholder="Введите логин (только латинские буквы и цифры)"
            />
          </label>
          {errors.login && <div className={styles.error}>{errors.login}</div>}
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>
            Пароль:
            <input 
              type="password" 
              value={formData.password} 
              onChange={handleChange('password')}
              className={styles.input}
              placeholder="Минимум 6 символов"
            />
          </label>
          {errors.password && <div className={styles.error}>{errors.password}</div>}
        </div>

        <button type="submit" className={styles.submitButton}>
          Зарегистрироваться
        </button>
      </form>
    </div>
  );
}