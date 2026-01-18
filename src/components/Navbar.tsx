"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Button } from "./ui/button";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const { data: session } = useSession();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="border-b bg-white sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-blue-600">
            📚 BookStore
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/" className="hover:text-blue-600 transition">
              Home
            </Link>
            <Link href="/books" className="hover:text-blue-600 transition">
              Books
            </Link>

            {session ? (
              <>
                <Link
                  href="/books/add"
                  className="hover:text-blue-600 transition"
                >
                  Add Book
                </Link>
                <div className="flex items-center gap-3">
                  <span className="text-sm">Hi, {session.user?.name}</span>
                  <Button onClick={() => signOut()} variant="outline" size="sm">
                    Logout
                  </Button>
                </div>
              </>
            ) : (
              <Link href="/login">
                <Button size="sm">Login</Button>
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t pt-4 space-y-3">
            <Link
              href="/"
              className="block hover:text-blue-600 transition py-2"
              onClick={closeMenu}
            >
              Home
            </Link>
            <Link
              href="/books"
              className="block hover:text-blue-600 transition py-2"
              onClick={closeMenu}
            >
              Books
            </Link>

            {session ? (
              <>
                <Link
                  href="/books/add"
                  className="block hover:text-blue-600 transition py-2"
                  onClick={closeMenu}
                >
                  Add Book
                </Link>
                <div className="pt-2 border-t space-y-3">
                  <p className="text-sm text-gray-600">
                    Hi, {session.user?.name}
                  </p>
                  <Button
                    onClick={() => {
                      signOut();
                      closeMenu();
                    }}
                    variant="outline"
                    size="sm"
                    className="w-full"
                  >
                    Logout
                  </Button>
                </div>
              </>
            ) : (
              <Link href="/login" onClick={closeMenu}>
                <Button size="sm" className="w-full">
                  Login
                </Button>
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
