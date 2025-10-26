import { useTheme } from "../context/ThemeContext";

export const useThemedStyles = () => {
  const { theme } = useTheme();

  const themed = (strings: TemplateStringsArray, ...values: any[]) => {
    const result = strings.reduce((acc, str, i) => {
      const value = values[i] || "";
      return acc + str.replace(/coffee-/g, `${theme}-`) + value;
    }, "");
    return result;
  };

  return themed;
};
