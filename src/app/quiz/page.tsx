"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/custom/header";
import Footer from "@/components/custom/footer";
import { QUIZ_QUESTIONS, calculateStressProfile } from "@/lib/constants";
import { saveQuizResult } from "@/lib/storage";
import { QuizAnswer } from "@/lib/types";
import { ArrowRight, ArrowLeft, CheckCircle } from "lucide-react";

export default function QuizPage() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const question = QUIZ_QUESTIONS[currentQuestion];
  const isLastQuestion = currentQuestion === QUIZ_QUESTIONS.length - 1;
  const progress = ((currentQuestion + 1) / QUIZ_QUESTIONS.length) * 100;

  const handleSelectOption = (optionIndex: number) => {
    setSelectedOption(optionIndex);
  };

  const handleNext = () => {
    if (selectedOption === null) return;

    const newAnswer: QuizAnswer = {
      questionId: question.id,
      answer: question.options[selectedOption].text,
      score: question.options[selectedOption].score,
    };

    const updatedAnswers = [...answers, newAnswer];
    setAnswers(updatedAnswers);

    if (isLastQuestion) {
      // Calcular resultado
      const totalScore = updatedAnswers.reduce(
        (sum, answer) => sum + answer.score,
        0
      );
      const profile = calculateStressProfile(totalScore);

      // Salvar resultado
      saveQuizResult({
        answers: updatedAnswers,
        totalScore,
        profile,
        completedAt: new Date().toISOString(),
      });

      // Redirecionar para página de resultado
      router.push("/resultado");
    } else {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setAnswers(answers.slice(0, -1));
      setSelectedOption(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-teal-50">
      <Header />

      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          {/* Header */}
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Descubra Seu Perfil de Stress
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              Responda 5 perguntas rápidas para entender melhor sua situação
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mt-8">
            <div className="flex items-center justify-between text-sm text-gray-600">
              <span>
                Pergunta {currentQuestion + 1} de {QUIZ_QUESTIONS.length}
              </span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-gray-200">
              <div
                className="h-full bg-gradient-to-r from-blue-600 to-teal-600 transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Question Card */}
          <div className="mt-12 rounded-2xl border border-gray-200 bg-white p-8 shadow-lg sm:p-12">
            <h2 className="text-2xl font-semibold text-gray-900">
              {question.question}
            </h2>

            <div className="mt-8 space-y-4">
              {question.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleSelectOption(index)}
                  className={`w-full rounded-lg border-2 p-4 text-left transition-all ${
                    selectedOption === index
                      ? "border-blue-600 bg-blue-50"
                      : "border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-50/50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-lg text-gray-700">{option.text}</span>
                    {selectedOption === index && (
                      <CheckCircle className="h-6 w-6 text-blue-600" />
                    )}
                  </div>
                </button>
              ))}
            </div>

            {/* Navigation Buttons */}
            <div className="mt-8 flex items-center justify-between">
              <button
                onClick={handleBack}
                disabled={currentQuestion === 0}
                className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-6 py-3 font-semibold text-gray-700 transition-all hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ArrowLeft className="h-5 w-5" />
                Voltar
              </button>

              <button
                onClick={handleNext}
                disabled={selectedOption === null}
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-teal-600 px-8 py-3 font-semibold text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
              >
                {isLastQuestion ? "Ver Resultado" : "Próxima"}
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Info Box */}
          <div className="mt-8 rounded-lg bg-blue-50 p-6 text-center">
            <p className="text-sm text-gray-600">
              🔒 Suas respostas são privadas e seguras. Usamos apenas para
              personalizar suas recomendações.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
