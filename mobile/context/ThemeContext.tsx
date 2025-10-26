import React, { createContext, useContext, useState, useEffect } from "react";
import { saveTheme, loadTheme } from "../services/themeStorage";

export type ThemeType = "coffee" | "forest" | "purple" | "ocean";

interface ThemeContextType {
  theme: ThemeType;
  changeTheme: (theme: ThemeType) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Only used for theme preview in the ThemeSwitcher
export const THEME_PREVIEW_COLORS = {
  coffee: "#8B593E",
  forest: "#2E7D32",
  purple: "#6A1B9A",
  ocean: "#0277BD",
};

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState<ThemeType>("coffee");

  useEffect(() => {
    // Load saved theme on startup
    const initTheme = async () => {
      const savedTheme = await loadTheme();
      if (
        savedTheme &&
        Object.keys(THEME_PREVIEW_COLORS).includes(savedTheme)
      ) {
        setTheme(savedTheme as ThemeType);
      }
    };
    initTheme();
  }, []);

  const changeTheme = async (newTheme: ThemeType) => {
    setTheme(newTheme);
    await saveTheme(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, changeTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
