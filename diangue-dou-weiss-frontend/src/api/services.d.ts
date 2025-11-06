// Minimal declaration file for src/api/services

export interface Credentials {
  telephone: string;
  mot_de_passe: string;
}

export interface UserData {
  nom?: string;
  telephone: string;
  mot_de_passe: string;
  role?: string;
}

export interface CourseData {
  title: string;
  description?: string;
  video_url?: string;
}

export declare const authService: {
  login: (credentials: Credentials) => Promise<any>;
  register: (userData: UserData) => Promise<any>;
  logout: () => Promise<any>;
  getProfile: () => Promise<any>;
};

export declare const userService: {
  getAll: () => Promise<any>;
  getById: (id: string | number) => Promise<any>;
  update: (id: string | number, data: Partial<UserData>) => Promise<any>;
  delete: (id: string | number) => Promise<any>;
};

export declare const courseService: {
  getAll: () => Promise<any>;
  getById: (id: string | number) => Promise<any>;
  create: (data: CourseData) => Promise<any>;
  update: (id: string | number, data: Partial<CourseData>) => Promise<any>;
  delete: (id: string | number) => Promise<any>;
};

export declare const quizService: {
  getAll: () => Promise<any>;
  getById: (id: string | number) => Promise<any>;
  create: (data: any) => Promise<any>;
  update: (id: string | number, data: any) => Promise<any>;
  delete: (id: string | number) => Promise<any>;
};

export declare const paymentService: {
  getAll: () => Promise<any>;
  create: (data: any) => Promise<any>;
};

export declare const dashboardService: {
  getStats: () => Promise<any>;
};

export declare const statistiqueService: {
  getStats: () => Promise<any>;
};

export declare const testService: {
  test: () => Promise<any>;
};

