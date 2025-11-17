export const required = (value: string) => (value ? undefined : 'Поле обязательно')

export const isValidLogin = (value: string) => {
  if (!/^[a-z0-9]{6,20}$/.test(value)) {
    return "Логин должен содержать латинские буквы и цифры и быть длиной от 6 до 20";
  }
  return undefined;
};

export const isValidEmail = (value: string) => {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return "Введите корректный email адрес";
  }
  return undefined;
};

export const isValidPhone = (value: string) => {
  if (!/^\+?[78][-\(]?\d{3}\)?-?\d{3}-?\d{2}-?\d{2}$/.test(value)) {
    return "Введите корректный номер телефона";
  }
  return undefined;
};

export const minLength = (min: number) => (value: string) =>
  value.length >= min ? undefined : `Минимальная длина ${min} символов`;

export const composeValidators = (...validators: any[]) => (value: string) =>
  validators.reduce((error, validator) => error || validator(value), undefined)