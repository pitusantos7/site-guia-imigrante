"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/custom/header";
import Footer from "@/components/custom/footer";
import { CheckCircle, Download, Mail, ArrowRight, Star } from "lucide-react";
import { PRODUCT } from "@/lib/constants";

export default function SucessoPage() {
  const router = useRouter();

  useEffect(() => {
    // Disparar evento para atualizar carrinho no header
    window.dispatchEvent(new Event("cartUpdated"));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-teal-50">
      <Header />

      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          {/* Success Card */}
          <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-lg sm:p-12">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>

            <h1 className="mt-6 text-3xl font-bold text-gray-900 sm:text-4xl">
              Pagamento Confirmado! 🎉
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              Obrigado pela sua compra. Seu pedido foi processado com sucesso.
            </p>

            {/* Order Details */}
            <div className="mt-8 rounded-lg bg-blue-50 p-6 text-left">
              <h2 className="text-lg font-semibold text-gray-900">
                Detalhes do Pedido
              </h2>
              <div className="mt-4 space-y-2 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Produto:</span>
                  <span className="font-medium text-gray-900">
                    {PRODUCT.name}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Valor:</span>
                  <span className="font-medium text-gray-900">
                    {PRODUCT.currency} {PRODUCT.price.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Data:</span>
                  <span className="font-medium text-gray-900">
                    {new Date().toLocaleDateString("pt-BR")}
                  </span>
                </div>
              </div>
            </div>

            {/* Next Steps */}
            <div className="mt-8 space-y-4 text-left">
              <h2 className="text-xl font-bold text-gray-900">
                Próximos Passos
              </h2>

              <div className="flex items-start gap-4 rounded-lg border border-gray-200 bg-gradient-to-br from-blue-50 to-white p-4">
                <Mail className="h-6 w-6 flex-shrink-0 text-blue-600" />
                <div>
                  <h3 className="font-semibold text-gray-900">
                    Verifique seu Email
                  </h3>
                  <p className="mt-1 text-sm text-gray-600">
                    Enviamos o link de acesso ao guia para o email cadastrado.
                    Verifique também a caixa de spam.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-lg border-2 border-green-300 bg-gradient-to-br from-green-50 to-teal-50 p-4">
                <Star className="h-6 w-6 flex-shrink-0 animate-pulse text-green-600" />
                <div>
                  <h3 className="font-semibold text-gray-900">
                    Acesso Imediato ao Conteúdo Exclusivo! ✨
                  </h3>
                  <p className="mt-1 text-sm text-gray-600">
                    Seu plano personalizado de 30 dias está pronto! Clique no botão abaixo para acessar e baixar seu PDF.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <button
                onClick={() => router.push("/conteudo")}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-green-600 to-teal-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl"
              >
                <Download className="h-5 w-5" />
                Acessar e Baixar Meu PDF
                <ArrowRight className="h-5 w-5" />
              </button>

              <button
                onClick={() => router.push("/resultado")}
                className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-blue-600 bg-white px-8 py-4 text-lg font-semibold text-blue-600 transition-all hover:bg-blue-50"
              >
                Ver Resultado do Quiz
              </button>
            </div>
          </div>

          {/* Support Info */}
          <div className="mt-8 rounded-lg bg-blue-50 p-6 text-center">
            <p className="text-sm text-gray-600">
              Precisa de ajuda? Entre em contato conosco em{" "}
              <a
                href="mailto:suporte@guiadoimigrante.com"
                className="font-semibold text-blue-600 hover:underline"
              >
                suporte@guiadoimigrante.com
              </a>
            </p>
            <p className="mt-2 text-xs text-gray-500">
              Respondemos em até 24 horas
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
