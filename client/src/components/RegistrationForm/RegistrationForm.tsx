// components/RegistrationForm/RegistrationForm.tsx
import React, { FormEvent, useState } from "react";
import styles from "./RegistrationForm.module.css";

export type RegistrationFormData = {
  login: string;
  password: string;
  confirmPassword: string;
  name: string;
  email: string;
  phone: string;
}

type FormProps = {
  onSubmit: (data: Omit<RegistrationFormData, 'confirmPassword'>) => void;
}

const RegistrationForm: React.FC<FormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<RegistrationFormData>({
    login: "",
    password: "",
    confirmPassword: "",
    name: "",
    email: "",
    phone: ""
  });
  
  const [errors, setErrors] = useState<Partial<RegistrationFormData>>({});

  const isValid = (): boolean => {
    let result = true;
    const newErrors: Partial<RegistrationFormData> = {};

    // Проверка логина
    if (formData.login.length === 0) {
      newErrors.login = "Логин не может быть пустым.";
      result = false;
    } else if (formData.login.length < 3) {
      newErrors.login = "Логин должен быть не менее 3 символов.";
      result = false;
    }

    // Проверка email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email.length === 0) {
      newErrors.email = "Email не может быть пустым.";
      result = false;
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Введите корректный email.";
      result = false;
    }

    // Проверка пароля
    if (formData.password.length === 0) {
      newErrors.password = "Пароль не может быть пустым.";
      result = false;
    } else if (formData.password.length < 6) {
      newErrors.password = "Пароль должен быть не менее 6 символов.";
      result = false;
    }

    // Проверка подтверждения пароля
    if (formData.confirmPassword.length === 0) {
      newErrors.confirmPassword = "Подтвердите пароль.";
      result = false;
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Пароли не совпадают.";
      result = false;
    }

    // Проверка имени
    if (formData.name.length === 0) {
      newErrors.name = "Имя не может быть пустым.";
      result = false;
    }

    setErrors(newErrors);
    return result;
  };

  const handleChange = (field: keyof RegistrationFormData) => 
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormData(prev => ({
        ...prev,
        [field]: e.target.value
      }));
      
      if (errors[field]) {
        setErrors(prev => ({
          ...prev,
          [field]: undefined
        }));
      }
    };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isValid()) {
      // Убираем confirmPassword перед отправкой
      const { confirmPassword, ...dataToSubmit } = formData;
      onSubmit(dataToSubmit);
    }
  };

  return (
    <div className={styles.registrationForm}>
      <h3>Регистрация</h3>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label className={styles.label}>
            Логин*:
            <input 
              type="text" 
              value={formData.login} 
              onChange={handleChange('login')}
              className={styles.input}
              placeholder="Придумайте логин"
            />
          </label>
          {errors.login && <div className={styles.error}>{errors.login}</div>}
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>
            Email*:
            <input 
              type="email" 
              value={formData.email} 
              onChange={handleChange('email')}
              className={styles.input}
              placeholder="Введите ваш email"
            />
          </label>
          {errors.email && <div className={styles.error}>{errors.email}</div>}
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>
            Имя*:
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
            Телефон:
            <input 
              type="tel" 
              value={formData.phone} 
              onChange={handleChange('phone')}
              className={styles.input}
              placeholder="+7 (999) 123-45-67"
            />
          </label>
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>
            Пароль*:
            <input 
              type="password" 
              value={formData.password} 
              onChange={handleChange('password')}
              className={styles.input}
              placeholder="Придумайте пароль (мин. 6 символов)"
            />
          </label>
          {errors.password && <div className={styles.error}>{errors.password}</div>}
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>
            Повторите пароль*:
            <input 
              type="password" 
              value={formData.confirmPassword} 
              onChange={handleChange('confirmPassword')}
              className={styles.input}
              placeholder="Повторите пароль"
            />
          </label>
          {errors.confirmPassword && <div className={styles.error}>{errors.confirmPassword}</div>}
        </div>

        <button type="submit" className={styles.submitButton}>
          Зарегистрироваться
        </button>
      </form>
    </div>
  );
};

export default RegistrationForm;