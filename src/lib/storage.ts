// Utilitários para Local Storage

import { Cart, QuizResult, PaymentInfo } from "./types";

// Carrinho
export const getCart = (): Cart => {
  if (typeof window === "undefined") return { items: [], total: 0 };
  
  const cart = localStorage.getItem("cart");
  return cart ? JSON.parse(cart) : { items: [], total: 0 };
};

export const saveCart = (cart: Cart): void => {
  if (typeof window === "undefined") return;
  localStorage.setItem("cart", JSON.stringify(cart));
};

export const addToCart = (item: {
  id: string;
  name: string;
  price: number;
  image?: string;
}): void => {
  const cart = getCart();
  const existingItem = cart.items.find((i) => i.id === item.id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.items.push({ ...item, quantity: 1 });
  }

  cart.total = cart.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  saveCart(cart);
};

export const clearCart = (): void => {
  if (typeof window === "undefined") return;
  localStorage.removeItem("cart");
};

// Quiz
export const saveQuizResult = (result: QuizResult): void => {
  if (typeof window === "undefined") return;
  localStorage.setItem("quizResult", JSON.stringify(result));
};

export const getQuizResult = (): QuizResult | null => {
  if (typeof window === "undefined") return null;
  
  const result = localStorage.getItem("quizResult");
  return result ? JSON.parse(result) : null;
};

// Pagamento
export const savePaymentInfo = (info: PaymentInfo): void => {
  if (typeof window === "undefined") return;
  localStorage.setItem("paymentInfo", JSON.stringify(info));
};

export const getPaymentInfo = (): PaymentInfo | null => {
  if (typeof window === "undefined") return null;
  
  const info = localStorage.getItem("paymentInfo");
  return info ? JSON.parse(info) : null;
};

export const hasUserPaid = (): boolean => {
  const info = getPaymentInfo();
  return info?.hasPaid || false;
};
