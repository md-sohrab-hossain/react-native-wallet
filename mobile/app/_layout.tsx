import { Stack } from "expo-router";
import SafeScreen from "@/components/SafeScreen";
import { ThemeProvider } from "@/context/ThemeContext";

import "./global.css";

export default function RootLayout() {
  return (
    <ThemeProvider>
      <SafeScreen>
        <Stack />
      </SafeScreen>
    </ThemeProvider>
  );
}
