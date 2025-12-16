export const BASE_URL = "http://localhost:3001/api";

// Типы данных
export type User = {
  id: number;
  login: string;
  name: string;
  email: string;
  phone: string;
  role: 'client' | 'manager' | 'admin';
  created_at: string;
};

export type MassageType = {
  id: number;
  name: string;
  description: string;
  duration: number;
  price: number;
  image_url: string;
};

export type Psychologist = {
  id: number;
  name: string;
  specialization: string;
  description: string;
  experience: number;
  price_per_session: number;
  image_url: string;
};

export type Course = {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  duration: string;
  video_url: string;
  image_url: string;
  is_published: boolean;
  created_at: string;
};

export type MassageAppointment = {
  id: number;
  user_id: number;
  massage_type_id: number;
  appointment_date: string;
  status: string;
  notes: string;
  massage_name: string;
  duration: number;
  price: number;
};

export type PsychologistSession = {
  id: number;
  user_id: number;
  psychologist_id: number;
  session_date: string;
  status: string;
  notes: string;
  psychologist_name: string;
  specialization: string;
  price_per_session: number;
};

export type CoursePurchase = {
  id: number;
  user_id: number;
  course_id: number;
  purchased_at: string;
  purchase_price: number;
  title: string;
  description: string;
  video_url: string;
  image_url: string;
};

// Типы для форм
type LoginData = {
  login: string;
  password: string;
};

type RegistrationData = {
  login: string;
  password: string;
  name: string;
  email: string;
  phone: string;
};

type AppointmentData = {
  massageTypeId: number;
  appointmentDate: string;
  notes: string;
};

type SessionData = {
  psychologistId: number;
  sessionDate: string;
  notes: string;
};

const errorHandler = async (response: Response) => {
  if (!response.ok) {
    const responseData = await response.json();
    throw new Error(responseData.message || 'Ошибка сервера');
  }
};

export const API = {
  // Аутентификация
  auth: {
    login: async (data: LoginData) => {
      const response = await fetch(`${BASE_URL}/auth`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });
      await errorHandler(response);
      return await response.json();
    },
    logout: async () => {
      const response = await fetch(`${BASE_URL}/auth`, {
        method: "DELETE",
        credentials: "include",
      });
      await errorHandler(response);
      return await response.json();
    },
  },

  // Пользователи
  user: {
    register: async (data: RegistrationData) => {
      const response = await fetch(`${BASE_URL}/user`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });
      await errorHandler(response);
      return await response.json();
    },
    getCurrentUser: async (): Promise<User> => {
      const response = await fetch(`${BASE_URL}/user`, {
        credentials: "include",
        method: "GET"
      });
      await errorHandler(response);
      return await response.json();
    },
    updateUser: async (data: { name: string; email: string; phone: string }) => {
      const response = await fetch(`${BASE_URL}/user`, {
        method: "PUT",
        credentials: "include",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });
      await errorHandler(response);
      return await response.json();
    },
  },

  // Массаж
  massage: {
    getTypes: async (): Promise<MassageType[]> => {
      const response = await fetch(`${BASE_URL}/massage/types`);
      await errorHandler(response);
      return await response.json();
    },
    createAppointment: async (data: AppointmentData) => {
      const response = await fetch(`${BASE_URL}/massage/appointment`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });
      await errorHandler(response);
      return await response.json();
    },
    getMyAppointments: async (): Promise<MassageAppointment[]> => {
      const response = await fetch(`${BASE_URL}/massage/my-appointments`, {
        credentials: "include",
      });
      await errorHandler(response);
      return await response.json();
    },
  },

  // Психологи
  psychologist: {
    getPsychologists: async (): Promise<Psychologist[]> => {
      const response = await fetch(`${BASE_URL}/psychologist`);
      await errorHandler(response);
      return await response.json();
    },
    createSession: async (data: SessionData) => {
      const response = await fetch(`${BASE_URL}/psychologist/session`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });
      await errorHandler(response);
      return await response.json();
    },
    getMySessions: async (): Promise<PsychologistSession[]> => {
      const response = await fetch(`${BASE_URL}/psychologist/my-sessions`, {
        credentials: "include",
      });
      await errorHandler(response);
      return await response.json();
    },
  },

  // Курсы
  courses: {
    getAll: async (category?: string): Promise<Course[]> => {
      const url = category ? `${BASE_URL}/courses?category=${category}` : `${BASE_URL}/courses`;
      const response = await fetch(url);
      await errorHandler(response);
      return await response.json();
    },
    getById: async (id: number): Promise<Course> => {
      const response = await fetch(`${BASE_URL}/courses/${id}`);
      await errorHandler(response);
      return await response.json();
    },
    purchase: async (courseId: number) => {
      const response = await fetch(`${BASE_URL}/courses/${courseId}/purchase`, {
        method: "POST",
        credentials: "include",
      });
      await errorHandler(response);
      return await response.json();
    },
    getMyCourses: async (): Promise<CoursePurchase[]> => {
      const response = await fetch(`${BASE_URL}/courses/user/my-courses`, {
        credentials: "include",
      });
      await errorHandler(response);
      return await response.json();
    },
    checkAccess: async (courseId: number): Promise<{ hasAccess: boolean }> => {
      const response = await fetch(`${BASE_URL}/courses/${courseId}/access`, {
        credentials: "include",
      });
      await errorHandler(response);
      return await response.json();
    },
    // Админские методы для CMS
    create: async (data: Omit<Course, 'id' | 'created_at'>) => {
      const response = await fetch(`${BASE_URL}/courses`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });
      await errorHandler(response);
      return await response.json();
    },
    update: async (id: number, data: Partial<Course>) => {
      const response = await fetch(`${BASE_URL}/courses/${id}`, {
        method: "PUT",
        credentials: "include",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });
      await errorHandler(response);
      return await response.json();
    },
  },
};