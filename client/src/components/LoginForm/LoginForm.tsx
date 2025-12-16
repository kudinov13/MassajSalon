// components/LoginForm/LoginForm.tsx - обновленный
import React, { FormEvent, useState } from "react";
import styles from "./LoginForm.module.css";

export type LoginFormData = {
  login: string;
  password: string;
}

type FormProps = {
  onSubmit: (data: LoginFormData) => void;
}

const LoginForm: React.FC<FormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    login: "",
    password: ""
  });
  
  const [errors, setErrors] = useState({
    login: "",
    password: ""
  });

  const isValid = (): boolean => {
    let result = true;
    const newErrors = {
      login: "",
      password: ""
    };

    if (formData.login.length === 0) {
      newErrors.login = "Email или логин не может быть пустым.";
      result = false;
    }

    if (formData.password.length === 0) {
      newErrors.password = "Пароль не может быть пустым.";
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
    <div className={styles.loginForm}>
      <h3>Вход в систему</h3>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label className={styles.label}>
            Email или логин:
            <input 
              type="text" 
              value={formData.login} 
              onChange={handleChange('login')}
              className={styles.input}
              placeholder="Введите email или логин"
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
              placeholder="Введите ваш пароль"
            />
          </label>
          {errors.password && <div className={styles.error}>{errors.password}</div>}
        </div>

        <button type="submit" className={styles.submitButton}>
          Войти
        </button>
      </form>
    </div>
  );
};

export default LoginForm;