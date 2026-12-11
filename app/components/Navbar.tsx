"use client";

import { useState } from "react";
import Link from "next/link";
import AdinkraheneIcon from "./AdinkraheneIcon";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="border-b border-yellow-700 py-4">
      <div className="flex items-center justify-between pr-12">
        <Link
          href="/"
          className="flex items-center gap-2 cursor-pointer"
        >
          <AdinkraheneIcon />
          <span className="font-bold text-base md:text-2xl tracking-wide text-yellow-600">
            ADINCRA
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-4 text-lg font-semibold text-yellow-600">
          <Link href="/profiles">
            <span>Directory</span>
          </Link>

          <Link href="/about">
            <span>About</span>
          </Link>

          <Link href="/adinkra-taxonomy">
            <span>Taxonomy</span>
          </Link>

          <Link href="/login">
            <span>Sign In</span>
          </Link>

          <Link href="/signup">
            <span>Join</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden px-3 py-2 border rounded text-yellow-700"
        >
          ☰ Menu
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="md:hidden flex flex-col gap-3 mt-4 text-sm font-semibold text-yellow-600">
          <Link href="/profiles" onClick={() => setMenuOpen(false)}>
            Directory
          </Link>

          <Link href="/about" onClick={() => setMenuOpen(false)}>
            About
          </Link>

          <Link
            href="/adinkra-taxonomy"
            onClick={() => setMenuOpen(false)}
          >
            Taxonomy
          </Link>

          <Link href="/login" onClick={() => setMenuOpen(false)}>
            Sign In
          </Link>

          <Link href="/signup" onClick={() => setMenuOpen(false)}>
            Join
          </Link>
        </div>
      )}
    </nav>
  );
}