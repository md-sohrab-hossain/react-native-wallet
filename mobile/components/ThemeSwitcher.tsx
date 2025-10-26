import React from "react";
import { View, TouchableOpacity } from "react-native";
import {
  useTheme,
  THEME_PREVIEW_COLORS,
  ThemeType,
} from "../context/ThemeContext";

export const ThemeSwitcher = () => {
  const { theme, changeTheme } = useTheme();

  return (
    <View className="flex-row gap-2">
      {(Object.keys(THEME_PREVIEW_COLORS) as ThemeType[]).map((themeKey) => (
        <TouchableOpacity
          key={themeKey}
          onPress={() => changeTheme(themeKey)}
          className={`w-6 h-6 rounded-full ${
            themeKey === theme ? "border-2 border-white" : ""
          }`}
          style={{ backgroundColor: THEME_PREVIEW_COLORS[themeKey] }}
        />
      ))}
    </View>
  );
};
