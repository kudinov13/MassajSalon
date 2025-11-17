// Основные интерфейсы для проекта массажного салона

// Пользователь
export interface User {
  id: number;
  login: string;
  name: string;
  email: string;
  phone: string;
  created_at: string;
}

// Тип массажа
export interface MassageType {
  id: number;
  name: string;
  description: string;
  duration: number;
  price: number;
  image_url: string;
  is_active: boolean;
}

// Психолог
export interface Psychologist {
  id: number;
  name: string;
  specialization: string;
  description: string;
  experience: number;
  price_per_session: number;
  image_url: string;
  is_active: boolean;
}

// Курс
export interface Course {
  id: number;
  title: string;
  description: string;
  category: CourseCategory;
  price: number;
  duration: string;
  video_url: string;
  image_url: string;
  is_published: boolean;
  created_at: string;
}

// Запись на массаж
export interface MassageAppointment {
  id: number;
  user_id: number;
  massage_type_id: number;
  appointment_date: string;
  status: AppointmentStatus;
  notes: string;
  massage_name: string;
  duration: number;
  price: number;
}

// Консультация с психологом
export interface PsychologistSession {
  id: number;
  user_id: number;
  psychologist_id: number;
  session_date: string;
  status: AppointmentStatus;
  notes: string;
  psychologist_name: string;
  specialization: string;
  price_per_session: number;
}

// Покупка курса
export interface CoursePurchase {
  id: number;
  user_id: number;
  course_id: number;
  purchased_at: string;
  purchase_price: number;
  title: string;
  description: string;
  video_url: string;
  image_url: string;
}

// Товар в магазине
export interface ShopProduct {
  id: number;
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
  image_url: string;
  in_stock: boolean;
  ingredients?: string;
  usage?: string;
}

// Онлайн трансляция
export interface Webinar {
  id: number;
  title: string;
  description: string;
  date: string;
  time: string;
  duration: string;
  specialist: string;
  topics: string[];
  registration_url: string;
  is_upcoming: boolean;
}

// Результат теста диагностики
export interface TestResult {
  score: number;
  level: TestLevel;
  recommendations: string[];
  suggested_courses: number[];
  video_lesson_url?: string;
}

// Типы и перечисления

export enum CourseCategory {
  SELF_MASSAGE = 'self_massage',
  KINEZIO = 'kinezio',
  TIBETAN_BOWLS = 'tibetan_bowls',
  PSYCHOLOGY = 'psychology',
  NAILS_CARE = 'nails_care',
  POSTURE_CORRECTION = 'posture_correction',
  DIAGNOSTICS = 'diagnostics',
  SPA_RECIPES = 'spa_recipes',
  AROMATHERAPY = 'aromatherapy'
}

export enum ProductCategory {
  AROMATHERAPY = 'aromatherapy',
  SPA_RECIPES = 'spa_recipes',
  HERBAL_TEAS = 'herbal_teas',
  MASSAGE_TOOLS = 'massage_tools',
  COSMETICS = 'cosmetics'
}

export enum AppointmentStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled'
}

export enum TestLevel {
  EXCELLENT = 'excellent',
  GOOD = 'good',
  SATISFACTORY = 'satisfactory',
  NEEDS_IMPROVEMENT = 'needs_improvement'
}

export enum DiagnosticType {
  NAILS = 'nails',
  TONGUE = 'tongue',
  EYES = 'eyes',
  SKIN = 'skin',
  POSTURE = 'posture'
}

// Пропсы компонентов

export interface LoginFormData {
  login: string;
  password: string;
}

export interface RegistrationFormData {
  login: string;
  password: string;
  name: string;
  email: string;
  phone: string;
}

export interface AppointmentFormData {
  serviceType: 'massage' | 'psychology';
  serviceId: number;
  date: string;
  time: string;
  notes: string;
}

export interface CourseFilter {
  category?: CourseCategory;
  price_min?: number;
  price_max?: number;
  duration?: string;
  is_published?: boolean;
}

// Контекст приложения

export interface AppContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  cart: ShopProduct[];
  myCourses: CoursePurchase[];
  appointments: MassageAppointment[];
  sessions: PsychologistSession[];
  login: (userData: User) => void;
  logout: () => void;
  addToCart: (product: ShopProduct) => void;
  removeFromCart: (productId: number) => void;
  clearCart: () => void;
}

// Ответы API

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Формы валидации

export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

// Настройки темы

export interface ThemeSettings {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  textColor: string;
  fontFamily: string;
}

// Данные для графиков и статистики

export interface HealthMetric {
  date: string;
  value: number;
  type: 'energy' | 'stress' | 'sleep' | 'pain';
}

export interface ProgressData {
  period: string;
  metrics: HealthMetric[];
  averageScore: number;
  improvement: number;
}