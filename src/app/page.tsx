"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle, Star, Shield, Zap, Heart } from "lucide-react";
import Header from "@/components/custom/header";
import Footer from "@/components/custom/footer";
import { TESTIMONIALS, PRODUCT } from "@/lib/constants";
import { addToCart } from "@/lib/storage";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  const handleAddToCart = () => {
    addToCart({
      id: PRODUCT.id,
      name: PRODUCT.name,
      price: PRODUCT.price,
    });
    
    // Disparar evento customizado para atualizar o header
    window.dispatchEvent(new Event("cartUpdated"));
    
    router.push("/checkout");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-teal-50">
      <Header />

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
            Viva Sua Imigração{" "}
            <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
              Sem Stress
            </span>
          </h1>
          <p className="mt-6 text-lg text-gray-600 sm:text-xl">
            Descubra estratégias práticas para reduzir a ansiedade, superar
            desafios e construir uma vida equilibrada no seu novo país.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/quiz"
              className="group inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 to-teal-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl"
            >
              Fazer Quiz Gratuito
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <button
              onClick={handleAddToCart}
              className="inline-flex items-center justify-center rounded-lg border-2 border-blue-600 bg-white px-8 py-4 text-lg font-semibold text-blue-600 transition-all hover:bg-blue-50"
            >
              Comprar Guia Agora
            </button>
          </div>

          {/* Trust Badges */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-green-600" />
              <span>Garantia de 30 dias</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-blue-600" />
              <span>Acesso imediato</span>
            </div>
            <div className="flex items-center gap-2">
              <Heart className="h-5 w-5 text-red-500" />
              <span>+500 vidas transformadas</span>
            </div>
          </div>
        </div>
      </section>

      {/* Problema Section */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-center text-3xl font-bold text-gray-900 sm:text-4xl">
              O Stress da Imigração é Real
            </h2>
            <p className="mt-6 text-center text-lg text-gray-600">
              Milhões de imigrantes enfrentam diariamente:
            </p>

            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {[
                "Ansiedade com burocracia e documentação",
                "Saudades de casa e isolamento social",
                "Dificuldades com o idioma local",
                "Pressão financeira e profissional",
                "Choque cultural e adaptação",
                "Incerteza sobre o futuro",
              ].map((problem, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 rounded-lg border border-gray-200 bg-gray-50 p-4"
                >
                  <div className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-red-500" />
                  <p className="text-gray-700">{problem}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 rounded-2xl bg-gradient-to-br from-blue-50 to-teal-50 p-8 text-center">
              <p className="text-xl font-semibold text-gray-900">
                Você não está sozinho. E existe uma solução.
              </p>
              <p className="mt-4 text-gray-600">
                O Guia do Imigrante Desestressado foi criado especialmente para
                ajudar você a superar esses desafios com estratégias práticas e
                comprovadas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefícios Section */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-center text-3xl font-bold text-gray-900 sm:text-4xl">
              O Que Você Vai Receber
            </h2>

            <div className="mt-12 space-y-4">
              {PRODUCT.features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
                >
                  <CheckCircle className="h-6 w-6 flex-shrink-0 text-green-600" />
                  <p className="text-lg text-gray-700">{feature}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <p className="text-2xl font-bold text-gray-900">
                Apenas {PRODUCT.currency} {PRODUCT.price.toFixed(2)}
              </p>
              <p className="mt-2 text-gray-600">
                Investimento único • Acesso vitalício
              </p>
              <button
                onClick={handleAddToCart}
                className="mt-8 inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 to-teal-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl"
              >
                Comprar Agora
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Depoimentos Section */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-center text-3xl font-bold text-gray-900 sm:text-4xl">
              Histórias de Sucesso
            </h2>
            <p className="mt-4 text-center text-lg text-gray-600">
              Veja como o guia transformou a vida de outros imigrantes
            </p>

            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {TESTIMONIALS.map((testimonial, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-gray-200 bg-gradient-to-br from-blue-50 to-white p-6 shadow-sm"
                >
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <p className="mt-4 text-gray-700">{testimonial.text}</p>
                  <div className="mt-6">
                    <p className="font-semibold text-gray-900">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-gray-600">
                      {testimonial.country}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="bg-gradient-to-br from-blue-600 to-teal-600 py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Comece Sua Jornada Sem Stress Hoje
            </h2>
            <p className="mt-6 text-lg text-blue-100">
              Junte-se a centenas de imigrantes que já transformaram suas vidas
              com o Guia do Imigrante Desestressado.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/quiz"
                className="inline-flex items-center justify-center rounded-lg border-2 border-white bg-white px-8 py-4 text-lg font-semibold text-blue-600 transition-all hover:bg-blue-50"
              >
                Fazer Quiz Gratuito
              </Link>
              <button
                onClick={handleAddToCart}
                className="inline-flex items-center justify-center rounded-lg border-2 border-white bg-transparent px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-white/10"
              >
                Comprar Guia • {PRODUCT.currency} {PRODUCT.price.toFixed(2)}
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-blue-100">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                <span>Garantia de 30 dias</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="h-5 w-5" />
                <span>Acesso imediato</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
