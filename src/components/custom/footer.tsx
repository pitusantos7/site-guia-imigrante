import Link from "next/link";
import { Mail, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-gray-50">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Sobre */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-gray-900">
              Guia do Imigrante Desestressado
            </h3>
            <p className="text-sm text-gray-600">
              Ajudando imigrantes a construírem uma vida equilibrada e feliz no
              novo país, com estratégias práticas de gerenciamento de stress.
            </p>
          </div>

          {/* Links Rápidos */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-gray-900">
              Links Rápidos
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-gray-600 transition-colors hover:text-blue-600"
                >
                  Início
                </Link>
              </li>
              <li>
                <Link
                  href="/quiz"
                  className="text-gray-600 transition-colors hover:text-blue-600"
                >
                  Fazer Quiz
                </Link>
              </li>
              <li>
                <Link
                  href="/checkout"
                  className="text-gray-600 transition-colors hover:text-blue-600"
                >
                  Comprar Guia
                </Link>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-gray-900">
              Contato
            </h3>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Mail className="h-4 w-4" />
              <a
                href="mailto:contato@guiadoimigrante.com"
                className="transition-colors hover:text-blue-600"
              >
                contato@guiadoimigrante.com
              </a>
            </div>
            <p className="mt-4 text-sm text-gray-600">
              Suporte em até 24 horas
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 border-t pt-8 text-center">
          <p className="flex items-center justify-center text-sm text-gray-600">
            Feito com <Heart className="mx-1 h-4 w-4 text-red-500" /> para
            imigrantes em todo o mundo
          </p>
          <p className="mt-2 text-xs text-gray-500">
            © {new Date().getFullYear()} Guia do Imigrante Desestressado. Todos
            os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
