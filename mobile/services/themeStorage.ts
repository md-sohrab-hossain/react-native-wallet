import AsyncStorage from "@react-native-async-storage/async-storage";

const THEME_KEY = "@wallet_theme";

export const saveTheme = async (theme: string) => {
  try {
    await AsyncStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    console.error("Error saving theme:", error);
  }
};

export const loadTheme = async () => {
  try {
    const theme = await AsyncStorage.getItem(THEME_KEY);
    return theme;
  } catch (error) {
    console.error("Error loading theme:", error);
    return null;
  }
};
