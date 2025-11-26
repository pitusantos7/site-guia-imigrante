"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/custom/header";
import Footer from "@/components/custom/footer";
import { getQuizResult, hasUserPaid, savePaymentInfo } from "@/lib/storage";
import { STRESS_PROFILES, PRODUCT } from "@/lib/constants";
import { QuizResult } from "@/lib/types";
import {
  CheckCircle,
  Lock,
  ArrowRight,
  TrendingUp,
  Heart,
  Lightbulb,
  Star,
} from "lucide-react";

export default function ResultadoPage() {
  const router = useRouter();
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null);
  const [isPaid, setIsPaid] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const result = getQuizResult();
    const paid = hasUserPaid();

    if (!result) {
      router.push("/quiz");
      return;
    }

    setQuizResult(result);
    setIsPaid(paid);
    setIsLoading(false);
  }, [router]);

  const handleUnlock = () => {
    router.push("/checkout");
  };

  const handleSimulatePurchase = () => {
    // Simular pagamento para demonstração
    savePaymentInfo({
      hasPaid: true,
      paidAt: new Date().toISOString(),
      orderId: `ORDER-${Date.now()}`,
    });
    setIsPaid(true);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-teal-50">
        <Header />
        <div className="container mx-auto flex min-h-[60vh] items-center justify-center px-4">
          <div className="text-center">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
            <p className="mt-4 text-gray-600">Carregando resultado...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!quizResult) return null;

  const profile = STRESS_PROFILES[quizResult.profile];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-teal-50">
      <Header />

      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          {/* Header */}
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Seu Resultado do Quiz
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              Análise completa do seu perfil de stress
            </p>
          </div>

          {/* Score Card */}
          <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-8 shadow-lg">
            <div className="text-center">
              <div
                className={`mx-auto inline-flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br ${profile.color} text-3xl font-bold text-white`}
              >
                {quizResult.totalScore}
              </div>
              <h2 className="mt-6 text-2xl font-bold text-gray-900">
                {profile.title}
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                {profile.description}
              </p>
            </div>
          </div>

          {/* Locked/Unlocked Content */}
          {!isPaid ? (
            <div className="mt-8 rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 p-12 text-center">
              <Lock className="mx-auto h-16 w-16 text-gray-400" />
              <h3 className="mt-6 text-2xl font-bold text-gray-900">
                Desbloqueie Suas Recomendações Personalizadas
              </h3>
              <p className="mt-4 text-lg text-gray-600">
                Adquira o Guia do Imigrante Desestressado para acessar:
              </p>

              <div className="mt-8 grid gap-4 text-left sm:grid-cols-2">
                {[
                  "Análise detalhada do seu perfil",
                  "Recomendações personalizadas",
                  "Estratégias práticas de redução de stress",
                  "Acesso vitalício ao conteúdo completo",
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 flex-shrink-0 text-green-600" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <button
                  onClick={handleUnlock}
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-teal-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl"
                >
                  Desbloquear Agora • {PRODUCT.currency} {PRODUCT.price.toFixed(2)}
                  <ArrowRight className="h-5 w-5" />
                </button>

                {/* Botão de demonstração */}
                <button
                  onClick={handleSimulatePurchase}
                  className="text-sm text-gray-500 underline hover:text-gray-700"
                >
                  (Simular compra para demo)
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Recommendations */}
              <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-8 shadow-lg">
                <div className="flex items-center gap-3">
                  <Lightbulb className="h-8 w-8 text-yellow-500" />
                  <h3 className="text-2xl font-bold text-gray-900">
                    Recomendações Personalizadas
                  </h3>
                </div>

                <div className="mt-6 space-y-4">
                  {profile.recommendations.map((recommendation, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-4 rounded-lg border border-gray-200 bg-gradient-to-br from-blue-50 to-white p-4"
                    >
                      <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                        {index + 1}
                      </div>
                      <p className="text-gray-700">{recommendation}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Next Steps */}
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                  <TrendingUp className="h-10 w-10 text-green-600" />
                  <h4 className="mt-4 text-xl font-bold text-gray-900">
                    Continue Progredindo
                  </h4>
                  <p className="mt-2 text-gray-600">
                    Use o Guia completo para implementar essas estratégias no
                    seu dia a dia.
                  </p>
                </div>

                <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                  <Heart className="h-10 w-10 text-red-500" />
                  <h4 className="mt-4 text-xl font-bold text-gray-900">
                    Cuide de Você
                  </h4>
                  <p className="mt-2 text-gray-600">
                    Lembre-se: sua saúde mental é prioridade. Não hesite em
                    buscar apoio profissional.
                  </p>
                </div>
              </div>

              {/* CTA */}
              <div className="mt-8 rounded-2xl bg-gradient-to-br from-blue-600 to-teal-600 p-8 text-center text-white">
                <h3 className="text-2xl font-bold">
                  Acesse Seu Plano Personalizado! 🎉
                </h3>
                <p className="mt-4 text-blue-100">
                  Seu conteúdo exclusivo de 30 dias está esperando por você. Comece sua transformação agora!
                </p>
                <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:justify-center">
                  <button
                    onClick={() => router.push("/conteudo")}
                    className="inline-flex items-center gap-2 rounded-lg border-2 border-white bg-white px-8 py-3 font-semibold text-blue-600 transition-all hover:bg-blue-50"
                  >
                    <Star className="h-5 w-5" />
                    Acessar Meu Conteúdo
                    <ArrowRight className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => router.push("/")}
                    className="inline-flex items-center gap-2 rounded-lg border-2 border-white bg-transparent px-8 py-3 font-semibold text-white transition-all hover:bg-white/10"
                  >
                    Voltar ao Início
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
