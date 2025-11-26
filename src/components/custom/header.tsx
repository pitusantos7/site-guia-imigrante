"use client";

import Link from "next/link";
import { ShoppingCart, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { getCart } from "@/lib/storage";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartItemsCount, setCartItemsCount] = useState(0);

  useEffect(() => {
    const updateCartCount = () => {
      const cart = getCart();
      const count = cart.items.reduce((sum, item) => sum + item.quantity, 0);
      setCartItemsCount(count);
    };

    updateCartCount();
    
    // Atualizar quando o carrinho mudar
    window.addEventListener("storage", updateCartCount);
    window.addEventListener("cartUpdated", updateCartCount);
    
    return () => {
      window.removeEventListener("storage", updateCartCount);
      window.removeEventListener("cartUpdated", updateCartCount);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-teal-500">
              <span className="text-xl font-bold text-white">G</span>
            </div>
            <span className="hidden font-semibold text-gray-900 sm:inline-block">
              Guia do Imigrante
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex md:items-center md:space-x-8">
            <Link
              href="/"
              className="text-sm font-medium text-gray-700 transition-colors hover:text-blue-600"
            >
              Início
            </Link>
            <Link
              href="/quiz"
              className="text-sm font-medium text-gray-700 transition-colors hover:text-blue-600"
            >
              Fazer Quiz
            </Link>
            <Link
              href="/checkout"
              className="text-sm font-medium text-gray-700 transition-colors hover:text-blue-600"
            >
              Comprar Guia
            </Link>
          </nav>

          {/* Cart & Mobile Menu */}
          <div className="flex items-center space-x-4">
            <Link
              href="/checkout"
              className="relative rounded-full p-2 text-gray-700 transition-colors hover:bg-gray-100 hover:text-blue-600"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartItemsCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                  {cartItemsCount}
                </span>
              )}
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden rounded-lg p-2 text-gray-700 transition-colors hover:bg-gray-100"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="border-t py-4 md:hidden">
            <div className="flex flex-col space-y-4">
              <Link
                href="/"
                onClick={() => setIsMenuOpen(false)}
                className="text-sm font-medium text-gray-700 transition-colors hover:text-blue-600"
              >
                Início
              </Link>
              <Link
                href="/quiz"
                onClick={() => setIsMenuOpen(false)}
                className="text-sm font-medium text-gray-700 transition-colors hover:text-blue-600"
              >
                Fazer Quiz
              </Link>
              <Link
                href="/checkout"
                onClick={() => setIsMenuOpen(false)}
                className="text-sm font-medium text-gray-700 transition-colors hover:text-blue-600"
              >
                Comprar Guia
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
