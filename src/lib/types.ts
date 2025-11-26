// Tipos para o sistema de vendas

export interface QuizAnswer {
  questionId: number;
  answer: string;
  score: number;
}

export interface QuizResult {
  answers: QuizAnswer[];
  totalScore: number;
  profile: StressProfile;
  completedAt: string;
}

export type StressProfile = 
  | "baixo-stress"
  | "stress-moderado"
  | "stress-alto"
  | "stress-critico";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

export interface Cart {
  items: CartItem[];
  total: number;
}

export interface PaymentInfo {
  hasPaid: boolean;
  paidAt?: string;
  orderId?: string;
}

export interface Question {
  id: number;
  question: string;
  options: {
    text: string;
    score: number;
  }[];
}
