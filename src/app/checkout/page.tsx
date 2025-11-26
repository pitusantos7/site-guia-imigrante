"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/custom/header";
import Footer from "@/components/custom/footer";
import { getCart, clearCart, savePaymentInfo } from "@/lib/storage";
import { PRODUCT } from "@/lib/constants";
import { Cart } from "@/lib/types";
import {
  ShoppingCart,
  CreditCard,
  Shield,
  CheckCircle,
  Trash2,
  Lock,
} from "lucide-react";
import Image from "next/image";

export default function CheckoutPage() {
  const router = useRouter();
  const [cart, setCart] = useState<Cart>({ items: [], total: 0 });
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  useEffect(() => {
    const currentCart = getCart();
    setCart(currentCart);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleRemoveItem = (itemId: string) => {
    const updatedCart = {
      ...cart,
      items: cart.items.filter((item) => item.id !== itemId),
    };
    updatedCart.total = updatedCart.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    setCart(updatedCart);
    // Atualizar localStorage
    if (typeof window !== "undefined") {
      localStorage.setItem("cart", JSON.stringify(updatedCart));
      window.dispatchEvent(new Event("cartUpdated"));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simular processamento de pagamento
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Salvar informação de pagamento
    savePaymentInfo({
      hasPaid: true,
      paidAt: new Date().toISOString(),
      orderId: `ORDER-${Date.now()}`,
    });

    // Limpar carrinho
    clearCart();

    // Redirecionar para página de sucesso
    router.push("/sucesso");
  };

  const isFormValid =
    formData.name &&
    formData.email &&
    formData.cardNumber &&
    formData.expiry &&
    formData.cvv;

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-teal-50">
      <Header />

      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Finalizar Compra
          </h1>

          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            {/* Formulário de Pagamento */}
            <div className="lg:col-span-2">
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-lg sm:p-8">
                <div className="flex items-center gap-3 border-b pb-4">
                  <CreditCard className="h-6 w-6 text-blue-600" />
                  <h2 className="text-xl font-bold text-gray-900">
                    Informações de Pagamento
                  </h2>
                </div>

                <form onSubmit={handleSubmit} className="mt-6 space-y-6">
                  {/* Nome Completo */}
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Nome Completo
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="João Silva"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="joao@email.com"
                    />
                  </div>

                  {/* Número do Cartão */}
                  <div>
                    <label
                      htmlFor="cardNumber"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Número do Cartão
                    </label>
                    <input
                      type="text"
                      id="cardNumber"
                      name="cardNumber"
                      value={formData.cardNumber}
                      onChange={handleInputChange}
                      required
                      maxLength={19}
                      className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="1234 5678 9012 3456"
                    />
                  </div>

                  {/* Validade e CVV */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="expiry"
                        className="block text-sm font-medium text-gray-700"
                      >
                        Validade
                      </label>
                      <input
                        type="text"
                        id="expiry"
                        name="expiry"
                        value={formData.expiry}
                        onChange={handleInputChange}
                        required
                        maxLength={5}
                        className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="MM/AA"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="cvv"
                        className="block text-sm font-medium text-gray-700"
                      >
                        CVV
                      </label>
                      <input
                        type="text"
                        id="cvv"
                        name="cvv"
                        value={formData.cvv}
                        onChange={handleInputChange}
                        required
                        maxLength={4}
                        className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="123"
                      />
                    </div>
                  </div>

                  {/* Botão de Pagamento */}
                  <button
                    type="submit"
                    disabled={!isFormValid || isProcessing}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-teal-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
                  >
                    {isProcessing ? (
                      <>
                        <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                        Processando...
                      </>
                    ) : (
                      <>
                        <Lock className="h-5 w-5" />
                        Finalizar Compra Segura
                      </>
                    )}
                  </button>

                  {/* Garantias */}
                  <div className="space-y-3 rounded-lg bg-green-50 p-4">
                    {PRODUCT.guarantees.map((guarantee, index) => (
                      <div key={index} className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 flex-shrink-0 text-green-600" />
                        <span className="text-sm text-gray-700">
                          {guarantee}
                        </span>
                      </div>
                    ))}
                  </div>
                </form>
              </div>
            </div>

            {/* Resumo do Pedido */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 rounded-2xl border border-gray-200 bg-white p-6 shadow-lg">
                <div className="flex items-center gap-3 border-b pb-4">
                  <ShoppingCart className="h-6 w-6 text-blue-600" />
                  <h2 className="text-xl font-bold text-gray-900">
                    Seu Pedido
                  </h2>
                </div>

                <div className="mt-6 space-y-4">
                  {cart.items.length === 0 ? (
                    <p className="text-center text-gray-500">
                      Seu carrinho está vazio
                    </p>
                  ) : (
                    cart.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-start gap-4 rounded-lg border border-gray-200 p-4"
                      >
                        <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-teal-500">
                          <span className="text-2xl font-bold text-white">
                            G
                          </span>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">
                            {item.name}
                          </h3>
                          <p className="mt-1 text-sm text-gray-600">
                            Quantidade: {item.quantity}
                          </p>
                          <p className="mt-1 font-bold text-blue-600">
                            € {item.price.toFixed(2)}
                          </p>
                        </div>
                        <button
                          onClick={() => handleRemoveItem(item.id)}
                          className="text-red-500 transition-colors hover:text-red-700"
                        >
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>
                    ))
                  )}
                </div>

                {cart.items.length > 0 && (
                  <>
                    <div className="mt-6 space-y-2 border-t pt-4">
                      <div className="flex justify-between text-gray-600">
                        <span>Subtotal</span>
                        <span>€ {cart.total.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-gray-600">
                        <span>Desconto</span>
                        <span className="text-green-600">€ 0.00</span>
                      </div>
                      <div className="flex justify-between border-t pt-2 text-xl font-bold text-gray-900">
                        <span>Total</span>
                        <span>€ {cart.total.toFixed(2)}</span>
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-600">
                      <Shield className="h-5 w-5 text-green-600" />
                      <span>Pagamento 100% seguro</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
