
"use client";

import Link from "next/link";
import { useTheme } from "@/context/ThemeContext";

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className=" flex sticky top-0 z-50 w-full border-b border-[var(--line)] bg-white dark:bg-[var(--background)] transition-[background-color,box-shadow] duration-300 ease-in-out">
      <div className="mx-auto flex min-h-[76px] w-[calc(100%_-_48px)] max-w-[1120px] items-center justify-between gap-6 max-[720px]:min-h-[68px] max-[720px]:w-[calc(100%_-_32px)] max-[720px]:max-w-[560px]">

        <Link
          className="text-[1.25rem] font-extrabold tracking-[0.12em] max-[460px]:text-[1.05rem]"
          href="/"
          aria-label="Tienda, inicio"
        >
          TIENDA
        </Link>

        <nav
          className="flex items-center gap-7 text-[0.94rem] text-[var(--muted)] max-[720px]:gap-4 max-[720px]:text-[0.86rem] max-[460px]:gap-3"
          aria-label="Navegación principal"
        >
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Cambiar a tema ${
              theme === "light" ? "oscuro" : "claro"
            }`}
            className="rounded-full p-2 transition-colors hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            {theme === "light" ? (
              <svg
                className="h-6 w-6 text-gray-800 dark:text-white"
                aria-hidden="true"
                width="24"
                height="24"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M11.675 2.015a.998.998 0 0 0-.403.011C6.09 2.4 2 6.722 2 12c0 5.523 4.477 10 10 10 4.356 0 8.058-2.784 9.43-6.667a1 1 0 0 0-1.02-1.33c-.08.006-.105.005-.127.005h-.001l-.028-.002A5.227 5.227 0 0 0 20 14a8 8 0 0 1-8-8c0-.952.121-1.752.404-2.558a.996.996 0 0 0 .096-.428V3a1 1 0 0 0-.825-.985Z"
                />
              </svg>
            ) : (
              <svg
                className="h-6 w-6 text-gray-800 dark:text-white"
                aria-hidden="true"
                width="24"
                height="24"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 5V3m0 18v-2M7.05 7.05 5.636 5.636m12.728 12.728L16.95 16.95M5 12H3m18 0h-2M7.05 16.95l-1.414 1.414M18.364 5.636 16.95 7.05M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z"
                />
              </svg>
            )}
          </button>

          <Link className="text-gray-800 dark:text-white" href="/">
            Inicio
          </Link>

          <Link className="text-gray-800 dark:text-white" href="/productos">
            Productos
          </Link>

          <Link className="text-gray-800 dark:text-white" href="/categoria">
            Categorías
          </Link>
        </nav>
      </div>
    </header>
  );
}
