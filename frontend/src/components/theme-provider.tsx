"use client";

// import { ThemeProvider as NextThemesProvider } from "next-themes";
import dynamic from "next/dynamic";

const NextThemesProvider = dynamic(
  () => import("next-themes").then((e) => e.ThemeProvider),
  {
    ssr: false,
  }
);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="light" // Par défaut, on commence en mode clair
      enableSystem={false} // Désactive la détection automatique du système
      disableTransitionOnChange // Évite les bugs de transition
      storageKey="theme"
    >
      {children}
    </NextThemesProvider>
  );
}
