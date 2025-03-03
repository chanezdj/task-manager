"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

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
