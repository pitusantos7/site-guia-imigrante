"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/custom/header";
import Footer from "@/components/custom/footer";
import { hasUserPaid, getQuizResult } from "@/lib/storage";
import { STRESS_PROFILES } from "@/lib/constants";
import { generatePDFContent } from "@/lib/pdf-generator";
import {
  Heart,
  CheckCircle,
  Calendar,
  Clock,
  Target,
  Sparkles,
  BookOpen,
  Users,
  Phone,
  Mail,
  Download,
  Star,
  TrendingUp,
  Shield,
  Zap,
  FileText,
} from "lucide-react";

export default function ConteudoPage() {
  const router = useRouter();
  const [isPaid, setIsPaid] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [userName, setUserName] = useState("Amigo(a)");
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    const paid = hasUserPaid();
    const result = getQuizResult();

    if (!paid) {
      router.push("/resultado");
      return;
    }

    setIsPaid(paid);
    setIsLoading(false);
  }, [router]);

  const handleDownloadPDF = () => {
    setIsDownloading(true);
    
    try {
      const result = getQuizResult();
      const profile = result ? STRESS_PROFILES[result.profile] : null;
      
      const pdfContent = generatePDFContent({
        userName: userName,
        profile: profile?.title || "Perfil Personalizado",
        score: result?.totalScore || 0,
        date: new Date().toLocaleDateString("pt-BR"),
      });

      // Criar blob e fazer download
      const blob = new Blob([pdfContent], { type: "text/html" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `Guia-Imigrante-Desestressado-${new Date().getTime()}.html`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      // Mostrar mensagem de sucesso
      setTimeout(() => {
        alert("✅ PDF baixado com sucesso! Abra o arquivo HTML no seu navegador e use Ctrl+P (ou Cmd+P no Mac) para imprimir ou salvar como PDF.");
        setIsDownloading(false);
      }, 500);
    } catch (error) {
      console.error("Erro ao gerar PDF:", error);
      alert("❌ Erro ao gerar PDF. Tente novamente.");
      setIsDownloading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-teal-50">
        <Header />
        <div className="container mx-auto flex min-h-[60vh] items-center justify-center px-4">
          <div className="text-center">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
            <p className="mt-4 text-gray-600">Carregando seu conteúdo...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-teal-50">
      <Header />

      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          {/* Welcome Hero */}
          <div className="rounded-3xl bg-gradient-to-br from-blue-600 via-teal-600 to-blue-700 p-8 text-white shadow-2xl sm:p-12">
            <div className="flex items-center gap-3">
              <Sparkles className="h-10 w-10 animate-pulse" />
              <h1 className="text-3xl font-bold sm:text-4xl">
                Bem-vindo(a) ao Seu Novo Começo! 🎉
              </h1>
            </div>
            <p className="mt-4 text-xl text-blue-100">
              Parabéns por dar este passo importante! Você acaba de desbloquear
              o caminho para uma vida mais leve, equilibrada e sem stress.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <div className="flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 backdrop-blur-sm">
                <CheckCircle className="h-5 w-5" />
                <span className="font-semibold">Acesso Vitalício</span>
              </div>
              <div className="flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 backdrop-blur-sm">
                <Shield className="h-5 w-5" />
                <span className="font-semibold">Conteúdo Exclusivo</span>
              </div>
              <div className="flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 backdrop-blur-sm">
                <Zap className="h-5 w-5" />
                <span className="font-semibold">Resultados Reais</span>
              </div>
            </div>
          </div>

          {/* Download PDF Section */}
          <div className="mt-8 rounded-2xl border-2 border-green-300 bg-gradient-to-br from-green-50 to-teal-50 p-8 shadow-lg">
            <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
              <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-green-500 to-teal-600 shadow-lg">
                <FileText className="h-10 w-10 text-white" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900">
                  📥 Baixe Seu Guia Completo em PDF
                </h2>
                <p className="mt-2 text-lg text-gray-700">
                  Tenha acesso offline ao seu plano personalizado de 30 dias. 
                  Baixe agora e comece sua transformação!
                </p>
              </div>
              <button
                onClick={handleDownloadPDF}
                disabled={isDownloading}
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-green-600 to-teal-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isDownloading ? (
                  <>
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                    Gerando PDF...
                  </>
                ) : (
                  <>
                    <Download className="h-5 w-5" />
                    Baixar PDF Agora
                  </>
                )}
              </button>
            </div>
            <div className="mt-4 rounded-lg bg-white/50 p-4">
              <p className="text-sm text-gray-600">
                💡 <strong>Dica:</strong> Após baixar, abra o arquivo HTML no navegador e use <strong>Ctrl+P</strong> (Windows) ou <strong>Cmd+P</strong> (Mac) para salvar como PDF ou imprimir.
              </p>
            </div>
          </div>

          {/* Seu Plano Personalizado */}
          <div className="mt-12">
            <div className="flex items-center gap-3 border-b-4 border-blue-600 pb-4">
              <Target className="h-8 w-8 text-blue-600" />
              <h2 className="text-3xl font-bold text-gray-900">
                Seu Plano Personalizado de 30 Dias
              </h2>
            </div>
            <p className="mt-4 text-lg text-gray-600">
              Este é o seu roteiro completo para transformar sua vida. Siga
              cada etapa com carinho e dedicação. Você merece!
            </p>
          </div>

          {/* Semana 1 */}
          <div className="mt-8 rounded-2xl border-2 border-blue-200 bg-white p-8 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-blue-600 text-xl font-bold text-white">
                1
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">
                  Semana 1: Reconhecimento e Aceitação
                </h3>
                <p className="text-sm text-gray-600">Dias 1-7</p>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-4 rounded-lg bg-blue-50 p-4">
                <Calendar className="h-6 w-6 flex-shrink-0 text-blue-600" />
                <div>
                  <h4 className="font-bold text-gray-900">
                    Dia 1-2: Identifique Seus Gatilhos
                  </h4>
                  <p className="mt-2 text-gray-700">
                    Pegue um caderno e anote todas as situações que te causam
                    stress durante o dia. Seja honesto(a) consigo mesmo(a). Não
                    julgue, apenas observe.
                  </p>
                  <div className="mt-3 rounded-md bg-white p-3">
                    <p className="text-sm font-semibold text-blue-600">
                      💡 Dica Prática:
                    </p>
                    <p className="mt-1 text-sm text-gray-600">
                      Configure 3 alarmes no celular (manhã, tarde, noite) para
                      lembrar de anotar como você está se sentindo.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-lg bg-blue-50 p-4">
                <Heart className="h-6 w-6 flex-shrink-0 text-red-500" />
                <div>
                  <h4 className="font-bold text-gray-900">
                    Dia 3-4: Pratique a Autocompaixão
                  </h4>
                  <p className="mt-2 text-gray-700">
                    Você está fazendo o melhor que pode. Repita isso todos os
                    dias ao acordar: "Eu estou fazendo o meu melhor e isso é
                    suficiente."
                  </p>
                  <div className="mt-3 rounded-md bg-white p-3">
                    <p className="text-sm font-semibold text-red-500">
                      ❤️ Exercício:
                    </p>
                    <p className="mt-1 text-sm text-gray-600">
                      Escreva uma carta para você mesmo(a) como se estivesse
                      falando com seu melhor amigo(a). Seja gentil e
                      encorajador(a).
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-lg bg-blue-50 p-4">
                <Clock className="h-6 w-6 flex-shrink-0 text-teal-600" />
                <div>
                  <h4 className="font-bold text-gray-900">
                    Dia 5-7: Estabeleça Limites Saudáveis
                  </h4>
                  <p className="mt-2 text-gray-700">
                    Aprenda a dizer "não" sem culpa. Você não precisa estar
                    disponível 24/7 para todo mundo. Seu tempo é precioso.
                  </p>
                  <div className="mt-3 rounded-md bg-white p-3">
                    <p className="text-sm font-semibold text-teal-600">
                      🎯 Ação Imediata:
                    </p>
                    <p className="mt-1 text-sm text-gray-600">
                      Escolha 1 compromisso que você pode recusar esta semana.
                      Pratique dizer "não" de forma educada mas firme.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Semana 2 */}
          <div className="mt-8 rounded-2xl border-2 border-teal-200 bg-white p-8 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-teal-600 text-xl font-bold text-white">
                2
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">
                  Semana 2: Construindo Rotinas Saudáveis
                </h3>
                <p className="text-sm text-gray-600">Dias 8-14</p>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-4 rounded-lg bg-teal-50 p-4">
                <BookOpen className="h-6 w-6 flex-shrink-0 text-teal-600" />
                <div>
                  <h4 className="font-bold text-gray-900">
                    Dia 8-10: Crie Sua Rotina Matinal
                  </h4>
                  <p className="mt-2 text-gray-700">
                    Comece o dia com intenção. Acorde 15 minutos mais cedo para
                    ter um momento só seu antes do caos começar.
                  </p>
                  <div className="mt-3 rounded-md bg-white p-3">
                    <p className="text-sm font-semibold text-teal-600">
                      ☀️ Rotina Sugerida:
                    </p>
                    <ul className="mt-2 space-y-1 text-sm text-gray-600">
                      <li>• 5 min: Respiração profunda ou meditação</li>
                      <li>• 5 min: Alongamento suave</li>
                      <li>• 5 min: Café/chá em silêncio (sem celular!)</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-lg bg-teal-50 p-4">
                <Users className="h-6 w-6 flex-shrink-0 text-purple-600" />
                <div>
                  <h4 className="font-bold text-gray-900">
                    Dia 11-12: Conecte-se com Pessoas Queridas
                  </h4>
                  <p className="mt-2 text-gray-700">
                    Ligue para alguém que você ama. Não mande mensagem, LIGUE.
                    A voz humana tem um poder incrível de nos acalmar.
                  </p>
                  <div className="mt-3 rounded-md bg-white p-3">
                    <p className="text-sm font-semibold text-purple-600">
                      💬 Sugestão:
                    </p>
                    <p className="mt-1 text-sm text-gray-600">
                      Marque um café virtual ou presencial com alguém que te faz
                      rir. Rir é remédio!
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-lg bg-teal-50 p-4">
                <TrendingUp className="h-6 w-6 flex-shrink-0 text-green-600" />
                <div>
                  <h4 className="font-bold text-gray-900">
                    Dia 13-14: Movimento é Vida
                  </h4>
                  <p className="mt-2 text-gray-700">
                    Você não precisa ir à academia. Uma caminhada de 20 minutos
                    já faz maravilhas. Mexa seu corpo, libere endorfina.
                  </p>
                  <div className="mt-3 rounded-md bg-white p-3">
                    <p className="text-sm font-semibold text-green-600">
                      🚶 Ideias Simples:
                    </p>
                    <ul className="mt-2 space-y-1 text-sm text-gray-600">
                      <li>• Caminhe até a padaria em vez de ir de carro</li>
                      <li>• Dance enquanto limpa a casa</li>
                      <li>• Suba escadas em vez de usar o elevador</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Semana 3 */}
          <div className="mt-8 rounded-2xl border-2 border-purple-200 bg-white p-8 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-purple-600 text-xl font-bold text-white">
                3
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">
                  Semana 3: Aprofundando o Autocuidado
                </h3>
                <p className="text-sm text-gray-600">Dias 15-21</p>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-4 rounded-lg bg-purple-50 p-4">
                <Star className="h-6 w-6 flex-shrink-0 text-yellow-500" />
                <div>
                  <h4 className="font-bold text-gray-900">
                    Dia 15-17: Gratidão Diária
                  </h4>
                  <p className="mt-2 text-gray-700">
                    Antes de dormir, escreva 3 coisas pelas quais você é
                    grato(a) hoje. Podem ser coisas simples: um café gostoso,
                    um sorriso, o sol.
                  </p>
                  <div className="mt-3 rounded-md bg-white p-3">
                    <p className="text-sm font-semibold text-yellow-600">
                      ✨ Benefício:
                    </p>
                    <p className="mt-1 text-sm text-gray-600">
                      A gratidão reprograma seu cérebro para focar no positivo,
                      reduzindo ansiedade e stress.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-lg bg-purple-50 p-4">
                <Phone className="h-6 w-6 flex-shrink-0 text-red-500" />
                <div>
                  <h4 className="font-bold text-gray-900">
                    Dia 18-19: Detox Digital
                  </h4>
                  <p className="mt-2 text-gray-700">
                    Desligue notificações não essenciais. Estabeleça horários
                    sem celular (ex: 1h antes de dormir).
                  </p>
                  <div className="mt-3 rounded-md bg-white p-3">
                    <p className="text-sm font-semibold text-red-500">
                      📵 Desafio:
                    </p>
                    <p className="mt-1 text-sm text-gray-600">
                      Passe um dia inteiro sem redes sociais. Use esse tempo
                      para ler, cozinhar ou simplesmente não fazer nada.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-lg bg-purple-50 p-4">
                <Heart className="h-6 w-6 flex-shrink-0 text-pink-500" />
                <div>
                  <h4 className="font-bold text-gray-900">
                    Dia 20-21: Faça Algo Que Você Ama
                  </h4>
                  <p className="mt-2 text-gray-700">
                    Quando foi a última vez que você fez algo só porque te dá
                    prazer? Pinte, cozinhe, cante, escreva. Reconecte-se com
                    sua essência.
                  </p>
                  <div className="mt-3 rounded-md bg-white p-3">
                    <p className="text-sm font-semibold text-pink-500">
                      🎨 Inspiração:
                    </p>
                    <p className="mt-1 text-sm text-gray-600">
                      Não precisa ser perfeito. O objetivo é se divertir e
                      relaxar, não criar uma obra-prima.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Semana 4 */}
          <div className="mt-8 rounded-2xl border-2 border-green-200 bg-white p-8 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-green-500 to-green-600 text-xl font-bold text-white">
                4
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">
                  Semana 4: Consolidação e Celebração
                </h3>
                <p className="text-sm text-gray-600">Dias 22-30</p>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-4 rounded-lg bg-green-50 p-4">
                <Target className="h-6 w-6 flex-shrink-0 text-green-600" />
                <div>
                  <h4 className="font-bold text-gray-900">
                    Dia 22-25: Revise Seu Progresso
                  </h4>
                  <p className="mt-2 text-gray-700">
                    Olhe para trás e veja o quanto você evoluiu. Compare como
                    você se sentia no Dia 1 com como se sente agora.
                  </p>
                  <div className="mt-3 rounded-md bg-white p-3">
                    <p className="text-sm font-semibold text-green-600">
                      📊 Reflexão:
                    </p>
                    <p className="mt-1 text-sm text-gray-600">
                      Escreva 5 mudanças positivas que você notou em si
                      mesmo(a). Celebre cada uma delas!
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-lg bg-green-50 p-4">
                <Sparkles className="h-6 w-6 flex-shrink-0 text-yellow-500" />
                <div>
                  <h4 className="font-bold text-gray-900">
                    Dia 26-28: Planeje o Futuro
                  </h4>
                  <p className="mt-2 text-gray-700">
                    Quais hábitos você quer manter? Crie um plano simples para
                    os próximos 3 meses. Seja realista e gentil consigo.
                  </p>
                  <div className="mt-3 rounded-md bg-white p-3">
                    <p className="text-sm font-semibold text-yellow-600">
                      🗓️ Dica:
                    </p>
                    <p className="mt-1 text-sm text-gray-600">
                      Escolha 3 hábitos principais para continuar. Não tente
                      fazer tudo de uma vez.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-lg bg-green-50 p-4">
                <CheckCircle className="h-6 w-6 flex-shrink-0 text-blue-600" />
                <div>
                  <h4 className="font-bold text-gray-900">
                    Dia 29-30: Celebre Sua Jornada! 🎉
                  </h4>
                  <p className="mt-2 text-gray-700">
                    Você chegou ao fim dos 30 dias! Isso é INCRÍVEL! Faça algo
                    especial para comemorar. Você merece!
                  </p>
                  <div className="mt-3 rounded-md bg-white p-3">
                    <p className="text-sm font-semibold text-blue-600">
                      🎊 Ideias de Celebração:
                    </p>
                    <ul className="mt-2 space-y-1 text-sm text-gray-600">
                      <li>• Jantar no seu restaurante favorito</li>
                      <li>• Compre algo que você estava querendo</li>
                      <li>• Tire um dia só para você</li>
                      <li>• Compartilhe sua conquista com quem você ama</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recursos Extras */}
          <div className="mt-12 rounded-2xl bg-gradient-to-br from-orange-50 to-yellow-50 p-8 shadow-lg">
            <div className="flex items-center gap-3">
              <Download className="h-8 w-8 text-orange-600" />
              <h2 className="text-2xl font-bold text-gray-900">
                Recursos Extras para Você
              </h2>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div className="rounded-lg border-2 border-orange-200 bg-white p-6">
                <h3 className="font-bold text-gray-900">
                  📱 Apps Recomendados
                </h3>
                <ul className="mt-4 space-y-2 text-sm text-gray-700">
                  <li>• Headspace (meditação guiada)</li>
                  <li>• Calm (sons relaxantes)</li>
                  <li>• Forest (foco e produtividade)</li>
                  <li>• Daylio (diário de humor)</li>
                </ul>
              </div>

              <div className="rounded-lg border-2 border-orange-200 bg-white p-6">
                <h3 className="font-bold text-gray-900">
                  📚 Leituras Inspiradoras
                </h3>
                <ul className="mt-4 space-y-2 text-sm text-gray-700">
                  <li>• "O Poder do Agora" - Eckhart Tolle</li>
                  <li>• "Mindfulness" - Mark Williams</li>
                  <li>• "A Coragem de Ser Imperfeito" - Brené Brown</li>
                  <li>• "Ansiedade" - Augusto Cury</li>
                </ul>
              </div>

              <div className="rounded-lg border-2 border-orange-200 bg-white p-6">
                <h3 className="font-bold text-gray-900">
                  🎧 Podcasts Úteis
                </h3>
                <ul className="mt-4 space-y-2 text-sm text-gray-700">
                  <li>• Mamilos (saúde mental)</li>
                  <li>• Café com Freud</li>
                  <li>• Introvertendo</li>
                  <li>• Durma com Essa</li>
                </ul>
              </div>

              <div className="rounded-lg border-2 border-orange-200 bg-white p-6">
                <h3 className="font-bold text-gray-900">
                  🧘 Técnicas de Respiração
                </h3>
                <ul className="mt-4 space-y-2 text-sm text-gray-700">
                  <li>• 4-7-8: Inspire 4s, segure 7s, expire 8s</li>
                  <li>• Box Breathing: 4s cada fase</li>
                  <li>• Respiração Diafragmática</li>
                  <li>• Respiração Alternada (Nadi Shodhana)</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Suporte */}
          <div className="mt-8 rounded-2xl border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-teal-50 p-8 text-center">
            <Heart className="mx-auto h-12 w-12 text-red-500" />
            <h2 className="mt-4 text-2xl font-bold text-gray-900">
              Você Não Está Sozinho(a)
            </h2>
            <p className="mt-4 text-lg text-gray-700">
              Estamos aqui para apoiar você em cada passo dessa jornada. Se
              precisar de ajuda, não hesite em nos contatar.
            </p>

            <div className="mt-6 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <a
                href="mailto:suporte@guiadoimigrante.com"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-all hover:bg-blue-700"
              >
                <Mail className="h-5 w-5" />
                suporte@guiadoimigrante.com
              </a>
            </div>

            <p className="mt-6 text-sm text-gray-600">
              Respondemos em até 24 horas. Sua saúde mental é nossa prioridade!
            </p>
          </div>

          {/* Mensagem Final */}
          <div className="mt-8 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 p-8 text-center text-white shadow-2xl">
            <Sparkles className="mx-auto h-16 w-16 animate-pulse" />
            <h2 className="mt-4 text-3xl font-bold">
              Você É Mais Forte Do Que Imagina
            </h2>
            <p className="mt-4 text-xl text-purple-100">
              Cada pequeno passo conta. Cada dia é uma nova oportunidade. Você
              está fazendo um trabalho incrível. Continue assim! 💪✨
            </p>
            <p className="mt-6 text-lg font-semibold">
              Com carinho,
              <br />
              Equipe Guia do Imigrante Desestressado ❤️
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
